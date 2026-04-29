import axios from 'axios'

/**
 * Axios instance using the Vite dev proxy.
 * Requests to /api/* are forwarded to http://localhost:3000/api/*
 * as configured in vite.config.js — no CORS issues in development.
 */
const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

/** Fetch all users. */
export const getUsers = () =>
  api.get('/users').then((res) => res.data)

/** Fetch a single user by ID. */
export const getUser = (id) =>
  api.get(`/users/${id}`).then((res) => res.data)

/** Create a new user. */
export const createUser = (payload) =>
  api.post('/users', payload).then((res) => res.data)

/** Update an existing user by ID. */
export const updateUser = (id, payload) =>
  api.put(`/users/${id}`, payload).then((res) => res.data)

/** Delete a user by ID. */
export const deleteUser = (id) =>
  api.delete(`/users/${id}`).then((res) => res.data)
