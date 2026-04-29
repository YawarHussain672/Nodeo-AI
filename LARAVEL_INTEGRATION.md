# Laravel Backend Integration Guide

This React frontend is optimized for a **PHP/Laravel/MySQL** backend stack.

## Architecture Overview

```
┌─────────────────┐     HTTP/REST     ┌─────────────────┐
│   React (Vite)  │  ←─────────────→  │  Laravel (PHP)  │
│   Port: 5173    │   Sanctum Auth    │   Port: 8000    │
└─────────────────┘                   └─────────────────┘
                                              │
                                              ▼
                                        ┌─────────────┐
                                        │   MySQL     │
                                        └─────────────┘
```

## Laravel API Requirements

### 1. Install Required Packages

```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

### 2. Database Migrations

Key tables needed:
- `users` — User accounts
- `conversations` — Chat threads
- `messages` — Chat messages
- `agents` — AI agent configurations
- `tasks` — Task management
- `memory_facts` — User memory/facts
- `integrations` — AI provider API keys
- `notifications` — User notifications

### 3. API Routes

**`routes/api.php`**:
```php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api;

// Auth (Sanctum)
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/user', [AuthController::class, 'user'])->middleware('auth:sanctum');

// Conversations
Route::get('/conversations', [ConversationController::class, 'index'])->middleware('auth:sanctum');
Route::get('/conversations/{id}', [ConversationController::class, 'show'])->middleware('auth:sanctum');
Route::post('/conversations', [ConversationController::class, 'store'])->middleware('auth:sanctum');
Route::post('/conversations/{id}/messages', [MessageController::class, 'store'])->middleware('auth:sanctum');

// Agents
Route::get('/agents', [AgentController::class, 'index'])->middleware('auth:sanctum');
Route::get('/agents/{id}', [AgentController::class, 'show'])->middleware('auth:sanctum');
Route::put('/agents/{id}', [AgentController::class, 'update'])->middleware('auth:sanctum');
Route::post('/agents/{id}/chat', [AgentController::class, 'chat'])->middleware('auth:sanctum');

// Tasks
Route::get('/tasks', [TaskController::class, 'index'])->middleware('auth:sanctum');
Route::get('/tasks/{id}', [TaskController::class, 'show'])->middleware('auth:sanctum');
Route::post('/tasks', [TaskController::class, 'store'])->middleware('auth:sanctum');
Route::put('/tasks/{id}', [TaskController::class, 'update'])->middleware('auth:sanctum');
Route::patch('/tasks/{id}/status', [TaskController::class, 'updateStatus'])->middleware('auth:sanctum');

// Memory
Route::get('/memory', [MemoryController::class, 'index'])->middleware('auth:sanctum');
Route::post('/memory/facts', [MemoryController::class, 'storeFact'])->middleware('auth:sanctum');

// Settings
Route::get('/settings', [SettingController::class, 'index'])->middleware('auth:sanctum');
Route::put('/settings', [SettingController::class, 'update'])->middleware('auth:sanctum');

// Integrations
Route::get('/integrations', [IntegrationController::class, 'index'])->middleware('auth:sanctum');
Route::post('/integrations', [IntegrationController::class, 'store'])->middleware('auth:sanctum');
```

## Frontend Environment Setup

### 1. Copy Environment Template

```bash
cp .env.example .env
```

### 2. Configure `.env`

```env
# Laravel API URL
VITE_API_BASE_URL=http://localhost:8000/api
VITE_SANCTUM_BASE_URL=http://localhost:8000

# For production
VITE_API_BASE_URL=https://your-laravel-app.com/api
```

### 3. Laravel CORS Configuration

**`config/cors.php`**:
```php
'allowed_origins' => [
    'http://localhost:5173',  // Vite dev server
    'https://yourdomain.com', // Production
],
'supports_credentials' => true,  // Required for Sanctum cookies
```

## Authentication Flow

1. **Login**: Frontend calls `POST /api/login` with email/password
2. **Sanctum**: Laravel returns auth token (or sets session cookie)
3. **CSRF**: Frontend fetches CSRF token via `/sanctum/csrf-cookie`
4. **Authenticated Requests**: All API calls include:
   - `Authorization: Bearer {token}` header, OR
   - Session cookie (with `credentials: 'include'`)
   - `X-XSRF-TOKEN` header for state-changing requests

## Real-Time Updates (WebSockets)

For chat real-time, use Laravel Echo + Pusher or Laravel Reverb:

```bash
composer require pusher/pusher-php-server
npm install --save-dev laravel-echo pusher-js
```

Channels:
- `private-conversation.{id}` — Messages in a conversation
- `private-App.Models.User.{id}` — User notifications

## Production Deployment

### Option 1: Separate Domains
- Frontend: `https://app.nodeo.com` (Vite build → static host)
- Backend: `https://api.nodeo.com` (Laravel → server/VPS)

### Option 2: Laravel Hosts React
```bash
# Build React for production
npm run build

# Copy dist to Laravel public/
cp -r dist/* ../laravel-app/public/

# Laravel serves React via catch-all route
Route::get('/{any}', function () {
    return file_get_contents(public_path('index.html'));
})->where('any', '.*');
```

## Key Integration Points

| Frontend File | Laravel Endpoint | Purpose |
|--------------|------------------|---------|
| `services/api.js` | All API routes | HTTP client with CSRF/auth |
| `hooks/useApi.js` | All endpoints | React Query-style hooks |
| `context/AuthContext.jsx` | `/login`, `/logout` | Auth state management |
| `ChatPage.jsx` | `/conversations/{id}/messages` | Real-time chat |
| `AgentsPage.jsx` | `/agents` | Agent listing |
| `TasksPage.jsx` | `/tasks` | Task CRUD |

## Testing

```bash
# Start Laravel
php artisan serve

# Start React (in another terminal)
npm run dev

# Both running:
# Laravel: http://localhost:8000
# React:   http://localhost:5173
```
