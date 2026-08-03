import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Form from './components/form'
import Search from './components/search'
import Projects from './components/projects'

function App() {
  const [projects, setProjects] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  const handleAddProject = (project) => {
    // Keep the existing list and adds the new project at the bottom.
    setProjects((currentProjects) => [
      ...currentProjects,
      {
        id: Date.now(),
        ...project,
      },
    ])
  }

  const filteredProjects = projects.filter((project) => {
    const searchableText = `${project.title} ${project.description}`.toLowerCase()
    return searchableText.includes(searchTerm.toLowerCase())
  })

  return (
    // Outer shell keeps the page centered without changing the existing single-page layout.
    <div className="min-h-screen bg-slate-50 px-2 py-4 sm:px-4">
      <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur">
        <Navbar />

        <div className="m-1 p-2 sm:p-4">
          <Form onAddProject={handleAddProject} />

          <div className="m-2 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:m-4 sm:p-8">
            <Search searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            <Projects projects={filteredProjects} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
