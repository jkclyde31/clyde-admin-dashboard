'use client'

import { usePathname } from "next/navigation"
import Link from "next/link"

interface BreadcrumbItem {
  label: string
  href: string
  isLast: boolean
}

type RouteNames = {
  [key: string]: string
}

const Breadcrumb: React.FC = () => {
  const pathname = usePathname()

  // Function to generate breadcrumbs based on pathname
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathSegments: string[] = pathname.split('/').filter(segment => segment !== '')
    
    // Always start with Home
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', href: '/', isLast: pathSegments.length === 0 }
    ]

    // Generate breadcrumbs for each path segment
    let currentPath: string = ''
    pathSegments.forEach((segment: string, index: number) => {
      currentPath += `/${segment}`
      const isLast: boolean = index === pathSegments.length - 1
      
      // Capitalize and format segment names
      let label: string = segment.charAt(0).toUpperCase() + segment.slice(1)
      
      // Handle special cases for better readability
      if (segment === 'list') {
        return // Skip 'list' segment as it's not user-friendly
      }
      
      // Format specific route names
      const routeNames: RouteNames = {
        'teachers': 'Teachers',
        'students': 'Students',
        'parents': 'Parents',
        'classes': 'Classes',
        'lessons': 'Lessons',
        'exams': 'Exams',
        'assignments': 'Assignments',
        'attendance': 'Attendance',
        'events': 'Events',
        'messages': 'Messages',
        'announcements': 'Announcements',
        'profile': 'Profile',
        'settings': 'Settings'
      }
      
      label = routeNames[segment] || label
      
      breadcrumbs.push({
        label,
        href: currentPath,
        isLast
      })
    })

    return breadcrumbs
  }

  const breadcrumbs: BreadcrumbItem[] = generateBreadcrumbs()

  return (
    <div className='flex items-center gap-2 text-sm'>
      {breadcrumbs.map((crumb: BreadcrumbItem, index: number) => (
        <div key={crumb.href} className='flex items-center gap-2'>
          {crumb.isLast ? (
            <span className='text-gray-800 font-medium'>{crumb.label}</span>
          ) : (
            <>
              <Link 
                href={crumb.href} 
                className='text-gray-500 hover:text-gray-800 transition-colors'
              >
                {crumb.label}
              </Link>
              <span className='text-gray-400'>/</span>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

export default Breadcrumb