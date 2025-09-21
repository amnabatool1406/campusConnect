

// // GSAP Scroll Animations
// gsap.utils.toArray(".card").forEach(card => {
//   gsap.from(card, {
//     opacity: 0, y: 40, duration: 0.6, ease: "power3.out",
//     scrollTrigger: { trigger: card, start: "top 85%" }
//   });
// });



    const events = [
  // Academic
  {
    id: "e1",
    name: "Annual Science Symposium",
    start: "2025-09-20T10:00:00",
    end: "2025-09-20T16:00:00",
    venue: "Main Auditorium",
    category: "Academic",
    description: "A large-scale symposium bringing together renowned scientists, professors, and researchers to share their latest discoveries. Attendees will engage in keynote talks, Q&A sessions, and interactive panel discussions covering multiple fields of science and technology.",
    img: "imgs/e1.jpg"
  },
  {
    id: "e4",
    name: "Guest Lecture: AI Ethics",
    start: "2025-07-12T14:00:00",
    end: "2025-07-12T16:00:00",
    venue: "Lecture Hall 2",
    category: "Academic",
    description: "An insightful guest lecture led by an international expert on artificial intelligence ethics. The session will focus on the moral dilemmas of AI in healthcare, education, and governance, followed by an interactive question round.",
    img: "imgs/e4.jpg"
  },
  {
    id: "e6",
    name: "Mathematics Research Workshop",
    start: "2025-09-25T09:00:00",
    end: "2025-09-25T13:00:00",
    venue: "Room 204, Science Block",
    category: "Academic",
    description: "A practical workshop for students and faculty to solve advanced mathematical problems, explore applied research, and collaborate on projects. Participants will also get exposure to mathematical software tools.",
    img: "imgs/a2.jpg"
  },
  {
    id: "e7",
    name: "Literature & Linguistics Conference",
    start: "2025-10-10T11:00:00",
    end: "2025-10-10T17:00:00",
    venue: "Library Conference Hall",
    category: "Academic",
    description: "A gathering of scholars and students exploring the evolution of literature and language. Sessions will cover contemporary fiction, poetry analysis, sociolinguistics, and cultural narratives.",
    img: "imgs/ac1.jpg"
  },

  // Cultural
  {
    id: "e2",
    name: "Cultural Fiesta",
    start: "2025-08-15T18:00:00",
    end: "2025-08-15T21:00:00",
    venue: "Open Grounds",
    category: "Cultural",
    description: "An evening filled with colorful performances including traditional dances, musical bands, and food stalls representing diverse cultures. Students from all departments will participate in showcasing their heritage.",
    img: "imgs/e2.jpg"
  },
  {
    id: "e8",
    name: "Drama & Theatre Night",
    start: "2025-09-28T19:00:00",
    end: "2025-09-28T22:00:00",
    venue: "Auditorium",
    category: "Cultural",
    description: "A night dedicated to performing arts where the drama society will present thought-provoking plays, comedy sketches, and improvisation acts. A celebration of talent and creativity.",
    img: "imgs/d1.png"
  },
  {
    id: "e9",
    name: "Art & Photography Exhibition",
    start: "2025-10-15T10:00:00",
    end: "2025-10-15T18:00:00",
    venue: "Exhibition Hall",
    category: "Cultural",
    description: "An exhibition featuring paintings, sculptures, and digital art by student artists along with a photography showcase. The event highlights creativity, imagination, and storytelling through visuals.",
    img: "imgs/d2.jpg"
  },
  {
    id: "e14",
    name: "Literary & Poetry Evening",
    start: "2025-11-22T17:00:00",
    end: "2025-11-22T20:30:00",
    venue: "Central Auditorium",
    category: "Cultural",
    description: "An inspiring evening celebrating the art of words. Students and invited poets will recite poetry, perform spoken word pieces, and share short stories. The event will also feature a book reading corner and open mic sessions for budding writers to showcase their creativity.",
    img: "imgs/d3.jpg"
  },

  // Sports
  {
    id: "e3",
    name: "Inter-Dept Football Cup",
    start: "2025-10-05T09:00:00",
    end: "2025-10-05T17:00:00",
    venue: "Sports Complex",
    category: "Sports",
    description: "The annual football championship where teams from different departments battle for the trophy. The event includes cheering squads, commentary, and a final awards ceremony.",
    img: "imgs/e3.jpg"
  },
  {
    id: "e10",
    name: "Table Tennis Tournament",
    start: "2025-09-30T12:00:00",
    end: "2025-09-30T17:00:00",
    venue: "Indoor Sports Hall",
    category: "Sports",
    description: "A competitive table tennis event open to singles and doubles teams. Fast-paced matches with knockout rounds leading to the grand final.",
    img: "imgs/s1.jpg"
  },
  {
    id: "e11",
    name: "Annual Athletics Meet",
    start: "2025-11-20T09:00:00",
    end: "2025-11-20T16:00:00",
    venue: "Track & Field Ground",
    category: "Sports",
    description: "A full-day athletics competition featuring track races, long jump, high jump, shot put, and relay races. A showcase of stamina, strength, and sportsmanship.",
    img: "imgs/s2.jpg"
  },
  {
    id: "e15",
    name: "Cricket Championship",
    start: "2025-12-05T08:00:00",
    end: "2025-12-05T18:00:00",
    venue: "Cricket Ground",
    category: "Sports",
    description: "One of the biggest sporting events of the year. Departmental teams will compete in a day-long cricket tournament filled with excitement, commentary, and enthusiastic spectators.",
    img: "imgs/s3.jpg"
  },

  // Departmental
  {
    id: "e5",
    name: "Department Meet & Greet",
    start: "2025-11-01T11:00:00",
    end: "2025-11-01T13:00:00",
    venue: "Lab 302",
    category: "Departmental",
    description: "An informal mixer for faculty, seniors, and newcomers of the department. A chance to build connections, share experiences, and welcome the new session with fun activities.",
    img: "imgs/e5.jpg"
  },
  {
    id: "e12",
    name: "Research Scholars Networking",
    start: "2025-09-18T15:00:00",
    end: "2025-09-18T17:00:00",
    venue: "Seminar Room A",
    category: "Departmental",
    description: "A networking meet exclusively for research scholars to exchange ideas, collaborate on projects, and present their work-in-progress in an open discussion format.",
    img: "imgs/r3.jpg"
  },
  {
    id: "e13",
    name: "Alumni Interaction Session",
    start: "2025-12-05T14:00:00",
    end: "2025-12-05T16:00:00",
    venue: "Conference Hall",
    category: "Departmental",
    description: "A special event connecting current students with department alumni. Alumni will share their career journeys, tips for industry preparation, and provide mentorship guidance.",
    img: "imgs/r4.jpg"
  }
];


    function formatRange(start,end){
      const s = new Date(start), e=new Date(end);
      return s.toLocaleDateString(undefined,{day:"2-digit",month:"short",year:"numeric"})+
             `, ${s.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})} - ${e.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}`;
    }

    function renderGrid(list){
      const grid=document.getElementById("eventsGrid");grid.innerHTML="";
      if(!list.length){document.getElementById("noResults").style.display="block";return}
      document.getElementById("noResults").style.display="none";

      list.forEach(ev=>{
        const div=document.createElement("div");
        div.className="card";
        div.innerHTML=`
          <img src="${ev.img}" alt="${ev.name}">
          <div class="card-content">
            <span class="pill">${ev.category}</span>
            <div class="title">${ev.name}</div>
            <div class="meta">${formatRange(ev.start,ev.end)} • ${ev.venue}</div>
            <div class="desc">${ev.description}</div>
            <div class="actions">
              <button class="ghost" onclick="openModal('${ev.id}')">See Details</button>
            </div>
          </div>`;
        grid.appendChild(div);
      });

      gsap.from(".card",{opacity:0,y:30,duration:0.6,stagger:0.1,ease:"power3.out",scrollTrigger:{trigger:grid,start:"top 80%"}})
    }

    function applyFilters(){
      const cat=document.getElementById("categorySelect").value;
      const search=document.getElementById("search").value.toLowerCase();
      let results=events;
      if(cat!=="all") results=results.filter(e=>e.category===cat);
      if(search) results=results.filter(e=>(e.name+" "+e.description).toLowerCase().includes(search));
      renderGrid(results);
    }

    function openModal(id){
      const ev=events.find(e=>e.id===id);
      if(!ev)return;
      document.getElementById("modalTitle").textContent=ev.name;
      document.getElementById("modalMeta").textContent=`${formatRange(ev.start,ev.end)} • ${ev.venue}`;
      document.getElementById("modalDesc").textContent=ev.description;
      document.getElementById("eventModal").classList.add("active");
    }
    function closeModal(){document.getElementById("eventModal").classList.remove("active");}

    document.getElementById("categorySelect").addEventListener("change",applyFilters);
    document.getElementById("search").addEventListener("input",applyFilters);
    document.querySelectorAll(".tab").forEach(t=>{
      t.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));t.classList.add("active");
        document.getElementById("categorySelect").value=t.dataset.cat==="all"?"all":t.dataset.cat;applyFilters();
      });
    });

    renderGrid(events);
// Custom Cursor
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {
  gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.2 });
});

// Show text only when card is hovered
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    cursor.textContent = "View";
    gsap.to(cursor, { width: 80, height: 80, duration: 0.3, ease: "power3.out" });
  });
  card.addEventListener("mouseleave", () => {
    cursor.textContent = "";
    gsap.to(cursor, { width: 0, height: 0, duration: 0.3, ease: "power3.inOut" });
  });
});
// === Professional Card Hover Animations ===
document.querySelectorAll(".card").forEach(card => {
  // Mouse enter
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      duration: 0.4,
      scale: 1.08,
      rotationY: 12,
      rotationX: 6,
      
      y: -10, // thoda upar uth jaye
      boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
      ease: "expo.out"
    });
  });

  // Mouse move → Parallax tilt (based on cursor position)
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const moveX = (relX / rect.width - 0.5) * 20; // -10 to 10
    const moveY = (relY / rect.height - 0.5) * 10; // -5 to 5

    gsap.to(card, {
      rotationY: moveX,
      rotationX: -moveY,
      duration: 0.4,
      ease: "power2.out"
    });
  });

  // Mouse leave
  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      duration: 0.5,
      scale: 1,
      rotationY: 0,
      rotationX: 0,
     border:"none",
      y: 0,
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      ease: "expo.inOut"
    });
  });
});


