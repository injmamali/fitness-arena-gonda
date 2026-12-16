document.addEventListener('DOMContentLoaded', () => {
  const GYM_WHATSAPP = '916392161422';

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  const programCards = document.querySelectorAll('.program-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      programCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  const programSelect = document.getElementById('programSelect');
  const bookingSection = document.getElementById('booking');

  document.querySelectorAll('.select-program-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenProgram = btn.getAttribute('data-program');
      if (programSelect && chosenProgram) {
        programSelect.value = chosenProgram;
        updateMessagePreview();
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const userNameInput = document.getElementById('userName');
  const userPhoneInput = document.getElementById('userPhone');
  const shiftSelect = document.getElementById('preferredShift');
  const goalInput = document.getElementById('fitnessGoal');
  const messagePreview = document.getElementById('messagePreview');
  const copyMsgBtn = document.getElementById('copyMsgBtn');
  const enquiryForm = document.getElementById('enquiryForm');

  function buildWhatsAppMessage() {
    const name = (userNameInput?.value || '').trim() || 'Prospective Member';
    const phone = (userPhoneInput?.value || '').trim() || 'Not provided';
    const program = programSelect?.value || 'Free Trial Workout Visit';
    const shift = shiftSelect?.value || 'Morning Shift (5:00 AM - 11:00 AM)';
    const goal = (goalInput?.value || '').trim();

    let msg = `Hello Fitness Arena Gonda! 💪\n`;
    msg += `I would like to enquire / book a session:\n\n`;
    msg += `• Name: ${name}\n`;
    msg += `• Contact: ${phone}\n`;
    msg += `• Interest: ${program}\n`;
    msg += `• Preferred Shift: ${shift}`;

    if (goal) {
      msg += `\n• Goal / Note: ${goal}`;
    }

    msg += `\n\nPlease share availability and fee details.`;
    return msg;
  }

  function updateMessagePreview() {
    if (messagePreview) {
      messagePreview.textContent = buildWhatsAppMessage();
    }
  }

  [userNameInput, userPhoneInput, programSelect, shiftSelect, goalInput].forEach((el) => {
    if (el) {
      el.addEventListener('input', updateMessagePreview);
      el.addEventListener('change', updateMessagePreview);
    }
  });

  updateMessagePreview();

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener('click', async () => {
      const text = buildWhatsAppMessage();
      try {
        await navigator.clipboard.writeText(text);
        const originalText = copyMsgBtn.textContent;
        copyMsgBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyMsgBtn.textContent = originalText;
        }, 2000);
      } catch (err) {
        const tempArea = document.createElement('textarea');
        tempArea.value = text;
        document.body.appendChild(tempArea);
        tempArea.select();
        document.execCommand('copy');
        document.body.removeChild(tempArea);
        copyMsgBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyMsgBtn.textContent = 'Copy Message';
        }, 2000);
      }
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = buildWhatsAppMessage();
      const waUrl = `https://wa.me/${GYM_WHATSAPP}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
