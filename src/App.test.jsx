import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('renders the navbar and form inputs', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /personal projects showcase app/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
  })

  it('adds a project when the form is submitted', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.type(screen.getByLabelText(/title/i), 'My Portfolio')
    await user.type(screen.getByLabelText(/description/i), 'A React showcase site')
    await user.click(screen.getByRole('button', { name: /add project/i }))

    expect(await screen.findByText('My Portfolio')).toBeInTheDocument()
    expect(screen.getByText('A React showcase site')).toBeInTheDocument()
  })

  it('filters projects by search text', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.type(screen.getByLabelText(/title/i), 'Weather App')
    await user.type(screen.getByLabelText(/description/i), 'Tracks daily conditions')
    await user.click(screen.getByRole('button', { name: /add project/i }))

    await user.clear(screen.getByLabelText(/title/i))
    await user.clear(screen.getByLabelText(/description/i))
    await user.type(screen.getByLabelText(/title/i), 'Travel Blog')
    await user.type(screen.getByLabelText(/description/i), 'Stories from around the world')
    await user.click(screen.getByRole('button', { name: /add project/i }))

    await user.type(screen.getByLabelText(/search projects/i), 'weather')

    expect(await screen.findByText('Weather App')).toBeInTheDocument()
    expect(screen.queryByText('Travel Blog')).not.toBeInTheDocument()
  })
})
