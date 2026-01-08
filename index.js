// ------------------------------
// SMOOTH SCROLL NAVIGATION
// ------------------------------
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    document.querySelector(targetId).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ------------------------------
// ACTIVE NAV LINK ON SCROLL
// ------------------------------
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ------------------------------
// EVENT POPUP DETAILS
// ------------------------------
const eventCards = document.querySelectorAll(".event-card");

eventCards.forEach(card => {
  card.addEventListener("click", () => {
    alert(
      `🎭 EVENT DETAILS\n\n${card.innerText}\n\n📍 MECHFIL '26\n👑 Royal Cultural Fest`
    );
  });
});

// ------------------------------
// COUNTDOWN TIMER
// ------------------------------
const festDate = new Date("May 21, 2026 09:00:00").getTime();

const countdownDiv = document.createElement("div");
countdownDiv.style.textAlign = "center";
countdownDiv.style.fontSize = "22px";
countdownDiv.style.marginTop = "20px";
countdownDiv.style.color = "gold";

document.querySelector(".hero").appendChild(countdownDiv);

setInterval(() => {
  const now = new Date().getTime();
  const distance = festDate - now;

  if (distance < 0) {
    countdownDiv.innerHTML = "🎉 MECHFIL '26 IS LIVE NOW!";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

  countdownDiv.innerHTML =
    `⏳ ${days} Days ${hours} Hours ${minutes} Minutes to go`;
}, 1000);

// ------------------------------
// REGISTRATION FORM SUBMISSION
// ------------------------------
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Registering...';
    submitBtn.disabled = true;

    const name = document.getElementById('name').value.trim();
    const department = document.getElementById('department').value;
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const year = document.getElementById('year').value;
    const event = document.getElementById('event').value;
    const team = document.getElementById('team').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (name === '' || department === '' || email === '' || phone === '' || year === '' || event === '') {
      alert('Please fill in all required fields (*)');
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      return;
    }

    // Phone validation (Indian mobile number)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      alert('Please enter a valid 10-digit phone number');
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      return;
    }

    // Team validation for team events
    const teamEvents = ['bands', 'antakshari', 'adzap', 'surfing', 'mime', 'waste'];
    if (teamEvents.includes(event) && team === '') {
      alert('Please enter team member names for team events');
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      return;
    }

    // Prepare data for API
    const registrationData = {
      fullName: name,
      department: department,
      email: email,
      phone: phone,
      year: year,
      event: event,
      teamMembers: team,
      message: message
    };

    try {
      // Send data to backend API
      const response = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData)
      });

      const result = await response.json();

      if (result.success) {
        // Success message
        const eventNames = {
          'dance': 'Dance to Tune',
          'bands': 'Battle of Bands',
          'antakshari': 'Antakshari',
          'adzap': 'Adzap',
          'surfing': 'Channel Surfing',
          'mono': 'Mono Acting',
          'mime': 'Mime',
          'shipwreck': 'Shipwreck',
          'block': 'Block and Tackle',
          'marketing': 'Illogical Marketing',
          'fame': '60s to Fame',
          'waste': 'Form from Waste',
          'debate': 'Flip Debate'
        };

        alert(`🎉 ${result.message}\n\nRegistration Details:\nName: ${name}\nDepartment: ${department}\nEvent: ${eventNames[event]}\n\nRegistration ID: ${result.registrationId}\n\nGet ready for MECHFIL '26! 👑`);
        contactForm.reset();
      } else {
        // Error from server
        alert(`❌ Registration Failed: ${result.message}`);
      }

    } catch (error) {
      console.error('Registration error:', error);
      alert('❌ Network error. Please check your internet connection and try again.');
    } finally {
      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

// ------------------------------
// PAGE LOAD MESSAGE
// ------------------------------
window.onload = () => {
  setTimeout(() => {
    alert("👑 Welcome to MECHFIL ’26 – A Royal Celebration!");
  }, 1000);
};
