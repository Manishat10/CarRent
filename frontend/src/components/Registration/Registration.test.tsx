import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Registration from './Registration'
import { BrowserRouter } from 'react-router-dom'

// Mock the useNavigate hook
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString()
    },
    clear: () => {
      store = {}
    },
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

// Mock users.json globally
vi.mock('./users.json', () => ({
  users: [{ email: 'existing@example.com' }],
}), { virtual: true })

describe('Registration Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.localStorage.clear()
    render(
      <BrowserRouter>
        <Registration />
      </BrowserRouter>
    )
  })

  const fillForm = ({
    name = '',
    surname = '',
    email = '',
    password = '',
    confirmpassword = '',
  } = {}) => {
    if (name) {
      const nameInput = screen.getByLabelText(/name/i)
      fireEvent.change(nameInput, { target: { value: name } })
    }

    if (surname) {
      const surnameInput = screen.getByLabelText(/surname/i)
      fireEvent.change(surnameInput, { target: { value: surname } })
    }

    if (email) {
      const emailInput = screen.getByLabelText(/email/i)
      fireEvent.change(emailInput, { target: { value: email } })
    }

    if (password) {
      const passwordInput = screen.getByLabelText(/password/i)
      fireEvent.change(passwordInput, { target: { value: password } })
    }

    if (confirmpassword) {
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i, {
        selector: 'input',
      })
      fireEvent.change(confirmPasswordInput, { target: { value: confirmpassword } })
    }
  }

  describe('Name field validation', () => {
    it('should show error when name is empty', async () => {
      const nameInput = screen.getByLabelText(/name/i)
      fireEvent.focus(nameInput)
      fireEvent.blur(nameInput)
      
      expect(await screen.findByText(/name is required/i)).toBeInTheDocument()
    })

    it('should show error when name contains non-latin characters', async () => {
      const nameInput = screen.getByLabelText(/name/i)
      fireEvent.change(nameInput, { target: { value: 'Иван' } })
      fireEvent.blur(nameInput)
      
      expect(await screen.findByText(/only latin letters are allowed/i)).toBeInTheDocument()
    })
  })

  describe('Surname field validation', () => {
    it('should show error when surname is empty', async () => {
      const surnameInput = screen.getByLabelText(/surname/i)
      fireEvent.focus(surnameInput)
      fireEvent.blur(surnameInput)
      
      expect(await screen.findByText(/surname is required/i)).toBeInTheDocument()
    })

    it('should show error when surname contains non-latin characters', async () => {
      const surnameInput = screen.getByLabelText(/surname/i)
      fireEvent.change(surnameInput, { target: { value: 'Петров' } })
      fireEvent.blur(surnameInput)
      
      expect(await screen.findByText(/only latin letters are allowed/i)).toBeInTheDocument()
    })
  })

  describe('Email field validation', () => {
    it('should show error when email is empty', async () => {
      const emailInput = screen.getByLabelText(/email/i)
      fireEvent.focus(emailInput)
      fireEvent.blur(emailInput)
      
      expect(await screen.findByText(/email is required/i)).toBeInTheDocument()
    })

    it('should show error when email is invalid (no @)', async () => {
      const emailInput = screen.getByLabelText(/email/i)
      fireEvent.change(emailInput, { target: { value: 'testexample.com' } })
      fireEvent.blur(emailInput)
      
      expect(await screen.findByText(/the email is invalid/i)).toBeInTheDocument()
    })

    it('should show error when email is invalid (no .)', async () => {
      const emailInput = screen.getByLabelText(/email/i)
      fireEvent.change(emailInput, { target: { value: 'test@examplecom' } })
      fireEvent.blur(emailInput)
      
      expect(await screen.findByText(/the email is invalid/i)).toBeInTheDocument()
    })

    it('should show error when email contains only @ and .', async () => {
      const emailInput = screen.getByLabelText(/email/i)
      fireEvent.change(emailInput, { target: { value: '@.' } })
      fireEvent.blur(emailInput)
      
      expect(await screen.findByText(/the email is invalid/i)).toBeInTheDocument()
    })

    it('should show error when email is already registered', async () => {
      const emailInput = screen.getByLabelText(/email/i)
      fireEvent.change(emailInput, { target: { value: 'existing@example.com' } })
      fireEvent.blur(emailInput)
      
      expect(await screen.findByText(/this email is already registered/i)).toBeInTheDocument()
    })
  })

  describe('Password field validation', () => {
    it('should show error when password is empty', async () => {
      const passwordInput = screen.getByLabelText(/password/i)
      fireEvent.focus(passwordInput)
      fireEvent.blur(passwordInput)
      
      expect(await screen.findByText(/password is required/i)).toBeInTheDocument()
    })

    it('should show error when password is too short', async () => {
      const passwordInput = screen.getByLabelText(/password/i)
      fireEvent.change(passwordInput, { target: { value: 'short' } })
      fireEvent.blur(passwordInput)
      
      expect(await screen.findByText(/password must be at least 8 characters long/i)).toBeInTheDocument()
    })

    it('should show error when password has no capital letter', async () => {
      const passwordInput = screen.getByLabelText(/password/i)
      fireEvent.change(passwordInput, { target: { value: 'lowercase1!' } })
      fireEvent.blur(passwordInput)
      
      expect(await screen.findByText(/one capital letter/i)).toBeInTheDocument()
    })

    it('should show error when password has no lowercase letter', async () => {
      const passwordInput = screen.getByLabelText(/password/i)
      fireEvent.change(passwordInput, { target: { value: 'UPPERCASE1!' } })
      fireEvent.blur(passwordInput)
      
      expect(await screen.findByText(/one lowercase letter/i)).toBeInTheDocument()
    })

    it('should show error when password has no digit', async () => {
      const passwordInput = screen.getByLabelText(/password/i)
      fireEvent.change(passwordInput, { target: { value: 'NoDigits!' } })
      fireEvent.blur(passwordInput)
      
      expect(await screen.findByText(/one digit/i)).toBeInTheDocument()
    })

    it('should show error when password has no special character', async () => {
      const passwordInput = screen.getByLabelText(/password/i)
      fireEvent.change(passwordInput, { target: { value: 'NoSpecial1' } })
      fireEvent.blur(passwordInput)
      
      expect(await screen.findByText(/one special character/i)).toBeInTheDocument()
    })

    it('should show error when passwords do not match', async () => {
      const passwordInput = screen.getByLabelText(/password/i)
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i, {
        selector: 'input',
      })
      
      fireEvent.change(passwordInput, { target: { value: 'ValidPass1!' } })
      fireEvent.change(confirmPasswordInput, { target: { value: 'Different1!' } })
      fireEvent.blur(confirmPasswordInput)
      
      expect(await screen.findByText(/passwords should match/i)).toBeInTheDocument()
    })
  })

  describe('Page Redirection', () => {
    it('should redirect to mainpage when Cancel button is clicked', async () => {
      const cancelButton = screen.getByRole('button', { name: /cancel/i })
      await userEvent.click(cancelButton)
      
      expect(mockNavigate).toHaveBeenCalledWith('/mainpage')
    })

    it('should redirect to login page when form is submitted with valid data', async () => {
      fillForm({
        name: 'John',
        surname: 'Doe',
        email: 'test@example.com',
        password: 'ValidPass1!',
        confirmpassword: 'ValidPass1!',
      })

      const submitButton = screen.getByRole('button', { name: /register/i })
      await userEvent.click(submitButton)
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('login')
        expect(localStorage.getItem('user')).toBeTruthy()
        expect(localStorage.getItem('accountCreated')).toBe('true')
      })
    })

    it('should not redirect when form is submitted with invalid data', async () => {
      fillForm({
        name: '', // Invalid - empty
        surname: 'Doe',
        email: 'test@example.com',
        password: 'ValidPass1!',
        confirmpassword: 'ValidPass1!',
      })

      const submitButton = screen.getByRole('button', { name: /register/i })
      await userEvent.click(submitButton)
      
      await waitFor(() => {
        expect(mockNavigate).not.toHaveBeenCalled()
        expect(localStorage.getItem('user')).toBeNull()
      })
    })

    it('should allow submission after fixing invalid data', async () => {
      // First try with invalid data
      fillForm({
        name: '', // Invalid - empty
        surname: 'Doe',
        email: 'test@example.com',
        password: 'ValidPass1!',
        confirmpassword: 'ValidPass1!',
      })

      const submitButton = screen.getByRole('button', { name: /register/i })
      await userEvent.click(submitButton)
      
      await waitFor(() => {
        expect(mockNavigate).not.toHaveBeenCalled()
      })

      // Fix the invalid data
      fillForm({
        name: 'John', // Now valid
      })

      await userEvent.click(submitButton)
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('login')
      })
    })
  })
})