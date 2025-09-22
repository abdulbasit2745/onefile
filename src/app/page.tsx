import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div className="min-h-screen bg-slate-200 dark:bg-slate-900 text-slate-900 dark:text-white flex flex-col items-center py-10">
      
        {/* Header / Navbar */}
      <nav className="bg-slate-800 text-white px-160 py-4 flex gap-6">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      </nav>


       {/* homepage Content */}
      <div >
        <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/p1.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Tailwind CSS is the only framework that I've seen scale
        on large teams. It’s easy to customize, adapts to any design,
        and the build size is tiny.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        abdul basit
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, abdul
      </div>
    </figcaption>
  </div>
</figure>


       {/* about page Content */}
       <div>
        <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/p2.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Tailwind CSS is the only framework that I've seen scale
        on large teams. It’s easy to customize, adapts to any design,
        and the build size is tiny.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        abdul basit
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, Abdul
      </div>
    </figcaption>
  </div>
</figure>

       {/* contact page Content */}
       <div>
<figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/p3.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Tailwind CSS is the only framework that I've seen scale
        on large teams. It’s easy to customize, adapts to any design,
        and the build size is tiny.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        abdul basit
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, Abdul
      </div>
    </figcaption>
  </div>
</figure>



       </div>

       </div>
      </div>
    </div>
    
  )
}

export default page

