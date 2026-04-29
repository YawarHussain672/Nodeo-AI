// Custom hooks for Laravel API integration
import { useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';

// Generic data fetching hook
export function useApiData(fetchFunction, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

// Conversations hook
export function useConversations() {
  return useApiData(api.conversations.list, []);
}

// Single conversation with real-time updates
export function useConversation(id) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    // Fetch initial messages
    api.conversations.get(id).then(data => {
      setMessages(data.messages);
      setLoading(false);
    });

    // Subscribe to real-time updates (Laravel Echo)
    const unsubscribe = api.conversations.subscribe(id, (event) => {
      setMessages(prev => [...prev, event.message]);
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [id]);

  const sendMessage = async (content, agentMentions) => {
    const response = await api.conversations.sendMessage(id, content, agentMentions);
    // Optimistic update or wait for WebSocket
    setMessages(prev => [...prev, response.user_message]);
    return response;
  };

  return { messages, loading, sendMessage };
}

// Agents hook
export function useAgents() {
  return useApiData(api.agents.list, []);
}

// Tasks hook with filtering
export function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    const data = await api.tasks.list(filters);
    setTasks(data);
    setLoading(false);
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const updateTaskStatus = async (taskId, newStatus) => {
    await api.tasks.updateStatus(taskId, newStatus);
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, status: newStatus } : t
    ));
  };

  return { tasks, loading, refetch: fetchTasks, updateTaskStatus };
}

// User memory hook
export function useMemory() {
  const { data, loading, error, refetch } = useApiData(api.memory.get, []);

  const addFact = async (key, value) => {
    await api.memory.addFact(key, value);
    refetch();
  };

  const removeFact = async (key) => {
    await api.memory.deleteFact(key);
    refetch();
  };

  return { 
    memory: data, 
    loading, 
    error, 
    refetch, 
    addFact, 
    removeFact 
  };
}

// Notifications hook with real-time updates
export function useNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Initial fetch
    api.notifications.list().then(data => {
      setNotifications(data);
    });

    // Real-time subscription
    const unsubscribe = api.notifications.subscribe((notification) => {
      setNotifications(prev => [notification, ...prev]);
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const markAsRead = async (id) => {
    await api.notifications.markAsRead(id);
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read_at: new Date().toISOString() } : n
    ));
  };

  const markAllRead = async () => {
    await api.notifications.markAllRead();
    setNotifications(prev => prev.map(n => ({ ...n, read_at: new Date().toISOString() })));
  };

  const unreadCount = notifications.filter(n => !n.read_at).length;

  return { notifications, unreadCount, markAsRead, markAllRead };
}

// Auth hook
export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user/token
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('auth_token');
    
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
      setLoading(false);
    } else {
      // Try to fetch current user (session cookie)
      api.auth.me()
        .then(data => {
          setUser(data);
          localStorage.setItem('user', JSON.stringify(data));
        })
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    }
  }, []);

  const login = async (email, password) => {
    // Initialize CSRF first (Laravel requirement)
    await api.initSanctum();
    
    const response = await api.auth.login(email, password);
    
    if (response.token) {
      localStorage.setItem('auth_token', response.token);
    }
    localStorage.setItem('user', JSON.stringify(response.user));
    setUser(response.user);
    return response;
  };

  const logout = async () => {
    await api.auth.logout();
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return { user, loading, login, logout, isAuthenticated: !!user };
}
