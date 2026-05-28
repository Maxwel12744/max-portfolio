// ===== ACTIVE NAV LINK ON CLICK =====
const navLinks = document.querySelectorAll(".nav-links li a");

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    // Remove active from ALL links
    navLinks.forEach((l) => l.classList.remove("active"));
    // Add active ONLY to the clicked link
    this.classList.add("active");
  });
});
/* =============================================
   BUTTON WRAPPER
   - The div that wraps the button
   - Centers it and adds space above
============================================= */
.button {
  margin-top: 2rem;     /* Push button down, away from the description text */
  display: flex;        /* Flexbox so we can center the button inside */
  justify-content: center; /* Center the button horizontally */
}


/* =============================================
   THE MAIN BUTTON STYLES
   - Base appearance of the button
   - Transparent background with cyan border
============================================= */
.view-projects-btn {
  position: relative;   /* Required so the ::before sliding fill stays
                           inside the button boundaries */
  padding: 0.85rem 2.2rem; /* Space inside button — top/bottom, left/right */
  font-family: 'Poppins', sans-serif; /* Match the rest of your portfolio font */
  font-size: 1rem;
  font-weight: 500;     /* Medium weight — not too thin, not too bold */
  color: #fff;          /* White text by default */
  background: transparent; /* No fill — see-through background */
  border: 2px solid #38bdf8; /* Cyan border around the button */
  border-radius: 8px;   /* Slightly rounded corners */
  cursor: pointer;      /* Shows hand cursor when hovering — tells user it's clickable */
  letter-spacing: 0.05em; /* Slight spacing between letters */
  overflow: hidden;     /* IMPORTANT — clips the sliding fill so it doesn't
                           spill outside the button edges */
  transition: color 0.3s ease; /* Smoothly animate text color change on hover */
  z-index: 1;           /* Sit above the ::before sliding fill layer */
}


/* =============================================
   THE SLIDING FILL (::before pseudo-element)
   - This is an invisible layer behind the button text
   - It slides in from the LEFT on hover
   - Creates the "fill" animation effect
============================================= */
.view-projects-btn::before {
  content: '';          /* Required for pseudo-elements — even if empty */
  position: absolute;   /* Position it inside the button (relative parent) */
  top: 0;               /* Start from the top of the button */
  left: -100%;          /* START position: completely hidden to the LEFT
                           (-100% = fully off-screen to the left) */
  width: 100%;          /* Same width as the button */
  height: 100%;         /* Same height as the button */
  background: #38bdf8;  /* Cyan fill color — same as the border */
  transition: left 0.3s ease; /* Smoothly slide the left position on hover */
  z-index: -1;          /* Sit BEHIND the button text (z-index lower than button's 1) */
}


/* =============================================
   HOVER STATE — SLIDING FILL MOVES IN
   - When mouse hovers, the ::before moves from
     left: -100% → left: 0 (fully visible)
============================================= */
.view-projects-btn:hover::before {
  left: 0; /* END position: slides in to fully cover the button */
}


/* =============================================
   HOVER STATE — TEXT COLOR CHANGES
   - When the cyan fill covers the button,
     white text becomes hard to read
   - So we flip the text to dark color
============================================= */
.view-projects-btn:hover {
  color: #0a0a1a; /* Dark text on hover so it's readable on the cyan background */
}


/* =============================================
   RIPPLE ANIMATION KEYFRAME
   - Defines how the ripple circle grows and fades
     when the button is clicked
   - "from" state is set in JavaScript (scale: 0)
   - "to" state is defined here
============================================= */
@keyframes ripple-effect {
  to {
    transform: scale(2.5); /* Grow the circle to 2.5x its original size */
    opacity: 0;            /* Fade it out as it grows */
  }
}