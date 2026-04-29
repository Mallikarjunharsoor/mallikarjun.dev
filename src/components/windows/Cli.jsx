import React from 'react'
import Terminal from 'react-console-emulator'
import Window from './Window'
import './Cli.scss'

const Cli = ({ windowName, windowsState, setWindowsState }) => {
  const commands = {
    help: {
      description: 'List all available commands.',
      usage: 'help',
      fn: () => {
        return `Available commands:
- help: List all available commands
- about: Show information about me
- projects: List my projects
- skills: Show my technical skills
- contact: Display contact information
- resume: Display my resume information
- echo: Echo a passed string
- ls: List files in current directory
- cat: Display file contents
- whoami: Show current user information
- clear: Clear the terminal`
      }
    },
    about: {
      description: 'Show information about me.',
      usage: 'about',
      fn: () => `Hi! I'm Mallikarjun, a passionate developer specializing in web technologies. I love creating interactive and user-friendly applications.`
    },
    projects: {
      description: 'List my projects.',
      usage: 'projects',
      fn: () => `My Projects:
1. macOS Portfolio - A React-based macOS-inspired portfolio website
2. CLI Emulator - Interactive terminal component for portfolios
3. Task Manager - A productivity app built with modern web technologies
4. Weather Dashboard - Real-time weather application with beautiful UI`
    },
    skills: {
      description: 'Show my technical skills.',
      usage: 'skills',
      fn: () => `Technical Skills:
Frontend: React, HTML5, CSS3, JavaScript (ES6+)
Backend: Node.js, Express.js, Java
Tools: Git, Tailwindcss, Vite
Databases: MongoDB, MySQL
Other: REST APIs, UI/UX Design`
    },
    contact: {
      description: 'Display contact information.',
      usage: 'contact',
      fn: () => `Contact Information:
Email: mallikarjunharsoor28@gmail.com
LinkedIn: linkedin.com/in/MallikarjunHarsoor
GitHub: github.com/mallikarjun
Portfolio: mallikarjun.dev`
    },
    resume: {
      description: 'Display my resume information.',
      usage: 'resume',
      fn: () => `Resume:
Name: Mallikarjun
Title: Full Stack Developer
Experience: Fresher
Education: Bachelor's in Electronics and Communication Engineering
Key Achievements:
- Built multiple React applications
- Led team projects using Agile methodologies
- Proficient in modern JavaScript frameworks
Download full resume: ]`
    },
    echo: {
      description: 'Echo a passed string.',
      usage: 'echo <string>',
      fn: (...args) => args.join(' ')
    },
    ls: {
      description: 'List files in current directory.',
      usage: 'ls',
      fn: () => `Documents/  Downloads/  Projects/  portfolio.jsx  README.md`
    },
    cat: {
      description: 'Display file contents.',
      usage: 'cat <filename>',
      fn: (filename) => {
        if (!filename) return 'Usage: cat <filename>'
        switch (filename) {
          case 'README.md':
            return `# My Portfolio\n\nWelcome to my interactive portfolio built with React!`
          case 'portfolio.jsx':
            return `// Main portfolio component\nconst Portfolio = () => {\n  return <div>Welcome to my portfolio!</div>\n}`
          default:
            return `cat: ${filename}: No such file or directory`
        }
      }
    },
    whoami: {
      description: 'Show current user information.',
      usage: 'whoami',
      fn: () => `mallikarjun (Developer & Designer)`
    }
  }

  return (
    <div>
      <Window height="60vh" width="50vw" windowName={windowName} windowsState={windowsState} setWindowsState={setWindowsState}>
        <div className='cli'>
          <Terminal
            className='terminal'
            welcomeMessage="Welcome to Mallikarjun's Portfolio CLI!\nAvailable commands: help, about, projects, skills, contact, resume, echo, ls, cat, whoami, clear\nType 'help' for detailed descriptions."
            commands={commands}
            noDefaults={true}
            promptLabel="Mallikarjun:~$"
          />
        </div>
      </Window>
    </div>
  )
}

export default Cli
