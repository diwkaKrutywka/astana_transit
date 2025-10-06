import http from './https'

export function auth(url, data, method = 'POST') {
  const config = {
    baseURL: 'https://api.medcontact.kz/',
    url: `auth/api/v1/auth/${url}`,
    method,
  }

  if (method === 'POST') {
    config.data = data
  } else {
    config.params = data
  }

  return http(config)
}
