import { ref } from 'vue'

const isLoggedIn = ref<boolean>(false)
const authToken = ref<string>('')
const username = ref<string>('emilys') // Default DummyJSON user
const userEmail = ref<string>('emilys@gmail.com')

export function useAuth() {
  function checkLocalToken() {
    const token = localStorage.getItem('auth_token')
    if (token) {
      authToken.value = token
      isLoggedIn.value = true
    }
  }

  async function login(userVal: string, passVal: string) {
    try {
      const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: userVal,
          password: passVal,
          expiresInMins: 30
        })
      })
      if (!res.ok) {
        throw new Error('Authentication failed. Check credentials.')
      }
      const data = await res.json()
      authToken.value = data.token
      localStorage.setItem('auth_token', data.token)
      isLoggedIn.value = true
      userEmail.value = data.email || `${userVal}@gmail.com`
      return true
    } catch (err: any) {
      console.error(err)
      throw err
    }
  }

  function logout() {
    localStorage.removeItem('auth_token')
    authToken.value = ''
    isLoggedIn.value = false
  }

  return {
    isLoggedIn,
    authToken,
    username,
    userEmail,
    checkLocalToken,
    login,
    logout
  }
}
