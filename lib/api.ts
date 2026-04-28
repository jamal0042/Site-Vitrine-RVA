// 📘 Ce fichier = le pont entre Next.js et Laravel
// Tous les appels API passent ici, c'est plus facile à maintenir

import axios from 'axios'

const api = axios.create({
baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1',
headers: { 'Content-Type': 'application/json' },
})

// 📘 Intercepteur : avant chaque requête, on ajoute le token automatiquement
// Ainsi on n'a pas besoin de le répéter dans chaque page
api.interceptors.request.use((config) => {
if (typeof window !== 'undefined') {
const token = localStorage.getItem('rva_token')
if (token) config.headers.Authorization = `Bearer ${token}`
}
return config
})

export default api

// ── Fonctions métier ──────────────────────────────────────────────

export const rechercherVols = (params: {
depart: string
arrivee: string
date: string
passagers: number
}) => api.get('/vols', { params })

export const login = (email: string, password: string) =>
api.post('/login', { email, password })

export const register = (data: {
name: string
email: string
password: string
password_confirmation: string
}) => api.post('/register', data)

export const creerReservation = (data: object) =>
api.post('/reservations', data)

export const mesReservations = () => api.get('/reservations')
export const getAgences      = () => api.get('/agences')
export const adminStats      = () => api.get('/admin/stats')