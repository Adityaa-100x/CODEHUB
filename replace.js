const fs = require('fs');
const htmlPath = 'landing_page.html';
const htmlData = fs.readFileSync(htmlPath, 'utf8');

const regex = /<section class="mt-24 px-6 md:px-20">([\s\S]*?)<\/ol>[\s\S]*?<\/div>\s*<\/section>/;

const newContent = `  <section class="mt-24 px-6 md:px-20">
    <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      
      <!-- Steps Text -->
      <div>
        <h2 class="text-3xl md:text-4xl font-extrabold mb-6" data-aos="fade-up">How CodeHub works.</h2>
        <p class="text-gray-500 mb-10 max-w-2xl" data-aos="fade-up" data-aos-delay="80">
          In three simple steps, go from idea to shipped project.
        </p>

        <ol class="space-y-8">
          <li class="flex gap-4 reveal-up" data-aos="fade-right">
            <div class="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-sm font-semibold mt-1">1</div>
            <div>
              <h3 class="font-semibold text-lg">Create your profile.</h3>
              <p class="text-gray-500 text-sm mt-1">Tell us your skills and what you want to build.</p>
            </div>
          </li>

          <li class="flex gap-4 reveal-up" data-aos="fade-right" data-aos-delay="80">
            <div class="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-sm font-semibold mt-1">2</div>
            <div>
              <h3 class="font-semibold text-lg">Join or start a team.</h3>
              <p class="text-gray-500 text-sm mt-1">Find open projects or create your own.</p>
            </div>
          </li>

          <li class="flex gap-4 reveal-up" data-aos="fade-right" data-aos-delay="160">
            <div class="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-sm font-semibold mt-1">3</div>
            <div>
              <h3 class="font-semibold text-lg">Ship and get noticed.</h3>
              <p class="text-gray-500 text-sm mt-1">Share demos and get feedback from the community.</p>
            </div>
          </li>
        </ol>
      </div>

      <!-- Visual Card -->
      <div class="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl tilt border border-gray-100 dark:border-gray-800" data-aos="fade-left">
        <div class="tilt-inner w-full h-full bg-black dark:bg-[#111] p-6 flex flex-col justify-end relative">
          <!-- Abstract code visual -->
          <div class="absolute inset-0 p-6 opactiy-90 font-mono text-[10px] sm:text-xs text-gray-500/30 overflow-hidden select-none pointer-events-none">
            <p>import { useState, useEffect } from 'react';</p>
            <p>import { supabase } from '@/lib/supabase';</p>
            <br>
            <p>export default function Workspace() {</p>
            <p class="pl-4">const [tasks, setTasks] = useState([]);</p>
            <p class="pl-4">const [team, setTeam] = useState(['Asha', 'Rahul']);</p>
            <br>
            <p class="pl-4">useEffect(() => {</p>
            <p class="pl-8">supabase.from('projects').on('INSERT', payload => {</p>
            <p class="pl-12">console.log('New commit received', payload);</p>
            <p class="pl-12 ml-4 mt-2 mb-2 w-32 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></p>
            <p class="pl-8">}).subscribe();</p>
            <p class="pl-4">}, []);</p>
            <br>
            <p class="pl-4">return (</p>
            <p class="pl-8">&lt;div className="kanban-board"&gt;</p>
            <p class="pl-12">&lt;Team members={team} /&gt;</p>
            <p class="pl-12">&lt;TaskList data={tasks} /&gt;</p>
            <p class="pl-8">&lt;/div&gt;</p>
            <p class="pl-4">)</p>
            <p>}</p>
            <p class="mt-4 opacity-50">/* System ready... */</p>
            <p class="opacity-50">/* Waiting for connections... */</p>
          </div>
          
          <!-- Foreground UI card -->
          <div class="relative z-10 bg-white dark:bg-[#1a1c23] p-5 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 ml-auto w-4/5 md:w-3/4 hover:-translate-y-2 transition-transform duration-300">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
                <span class="text-indigo-600 dark:text-indigo-400 font-bold">🚀</span>
              </div>
              <div>
                <p class="font-semibold text-sm">Project deployed!</p>
                <p class="text-xs text-gray-500">Live on production</p>
              </div>
            </div>
            <div class="space-y-2">
              <div class="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div class="w-3/4 h-full bg-green-500 rounded-full"></div>
              </div>
              <p class="text-xs text-right text-green-500 font-medium">Tests passed</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>`;

const newData = htmlData.replace(regex, newContent);
fs.writeFileSync(htmlPath, newData);
console.log("Replaced successfully!");
