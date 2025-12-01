"use client"

import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-neutral-200 bg-white py-8 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-[#1F1F1F]">
          © {currentYear} Beauty Salon
        </p>
        <Link
          href="/admin/login"
          className="text-sm text-[#1F1F1F] hover:text-[#111111] transition-colors"
        >
          Вход для персонала
        </Link>
      </div>
    </footer>
  )
}

