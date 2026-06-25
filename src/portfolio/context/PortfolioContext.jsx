import { createContext, useContext, useState, useCallback } from 'react'

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  const [selectedProject, setSelectedProject] = useState(null)
  const [caseStudyOpen, setCaseStudyOpen] = useState(false)

  const selectProject = useCallback((project) => {
    setSelectedProject(project)
  }, [])

  const openCaseStudy = useCallback((project) => {
    setSelectedProject(project)
    setCaseStudyOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeCaseStudy = useCallback(() => {
    setCaseStudyOpen(false)
    document.body.style.overflow = ''
  }, [])

  return (
    <PortfolioContext.Provider
      value={{
        selectedProject,
        caseStudyOpen,
        selectProject,
        openCaseStudy,
        closeCaseStudy,
        setSelectedProject,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider')
  return ctx
}
