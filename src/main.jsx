import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import DetailsSection from './components/DetailsSection.jsx';
import FloatingNav from './components/FloatingNav.jsx';
import GameEntrance from './components/GameEntrance.jsx';
import GallerySection from './components/GallerySection.jsx';
import HeroSection from './components/HeroSection.jsx';
import QuranOpening from './components/QuranOpening.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import StorySection from './components/StorySection.jsx';
import WeddingGiftSection from './components/WeddingGiftSection.jsx';
import RsvpSection from './components/RsvpSection.jsx';
import { getInvitation } from './api.js';

const SECTION_LINKS = [
  { id: 'home', label: 'HOME', icon: 'house-heart' },
  { id: 'story', label: 'KISAH', icon: 'heart' },
  { id: 'details', label: 'WAKTU & ACARA', icon: 'calendar-event' },
  { id: 'gallery', label: 'FOTO', icon: 'images' },
  { id: 'rsvp', label: 'RSVP', icon: 'chat-heart' },
  { id: 'gift', label: 'GIFT', icon: 'gift' },
];

function App() {
  const [invitationState, setInvitationState] = useState({ status: 'loading' });
  const [invitation, setInvitation] = useState(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const segments = window.location.pathname.split('/').filter(Boolean);
    if (segments.length !== 1) {
      setInvitationState({ status: 'not-found' });
      return undefined;
    }

    let slug;
    try {
      slug = decodeURIComponent(segments[0]);
    } catch {
      setInvitationState({ status: 'not-found' });
      return undefined;
    }

    let isCurrent = true;
    getInvitation(slug)
      .then((result) => {
        if (!isCurrent) return;
        if (!result) {
          setInvitationState({ status: 'not-found' });
          return;
        }

        setInvitation(result);
        setInvitationState({ status: 'ready' });
      })
      .catch((error) => {
        if (!isCurrent) return;
        setInvitationState({ status: 'error', message: error.message });
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    if (!isEntering) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setShowInvitation(true);
      setHasEntered(true);
      return undefined;
    }

    const revealTimer = window.setTimeout(() => setShowInvitation(true), 2400);
    const completeTimer = window.setTimeout(() => setHasEntered(true), 3000);
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(completeTimer);
    };
  }, [isEntering]);

  useEffect(() => {
    if (!hasEntered) return undefined;

    const sections = SECTION_LINKS
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length === 0) return;

        visibleSections.sort(
          (first, second) =>
            Math.abs(first.boundingClientRect.top - window.innerHeight * 0.35) -
            Math.abs(second.boundingClientRect.top - window.innerHeight * 0.35),
        );
        setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [hasEntered]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow =
      invitationState.status === 'ready' && !hasEntered ? 'hidden' : previousOverflow;
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [hasEntered, invitationState.status]);

  if (invitationState.status === 'loading') {
    return <main className="route-message" aria-live="polite">Memuat undangan...</main>;
  }

  if (invitationState.status === 'not-found') {
    return (
      <main className="route-message" role="status">
        <p className="route-message-code">404</p>
        <h1>Undangan tidak ditemukan</h1>
        <p>Periksa kembali tautan undangan yang kamu terima.</p>
      </main>
    );
  }

  if (invitationState.status === 'error') {
    return (
      <main className="route-message" role="alert">
        <h1>Undangan tidak dapat dimuat</h1>
        <p>{invitationState.message}</p>
      </main>
    );
  }

  return (
    <>
      {!hasEntered && (
        <GameEntrance
          recipientName={invitation.name}
          isEntering={isEntering}
          onEnter={() => setIsEntering(true)}
        />
      )}
      {showInvitation && (
        <div className="invitation-reveal">
          <SiteHeader />
          <main>
            <HeroSection />
            <QuranOpening />
            <StorySection />
            <DetailsSection />
            <GallerySection />
            <RsvpSection />
            <WeddingGiftSection />
          </main>
          <SiteFooter />
          <FloatingNav links={SECTION_LINKS} activeSection={activeSection} />
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
