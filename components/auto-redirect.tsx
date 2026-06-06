"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

type AutoRedirectProps = {
  delay?: number
}

export default function AutoRedirect({ delay = 5000 }: AutoRedirectProps) {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/")
    }, delay)

    return () => clearTimeout(timer)
  }, [router, delay])

  return null
}





