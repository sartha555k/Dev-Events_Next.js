"use client";
import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

const Navbar = () => {
  const handleLogoClick = () => {
    posthog.capture("nav_logo_clicked", {
      navigation_source: "navbar",
    });
  };

  const handleHomeClick = () => {
    posthog.capture("nav_home_clicked", {
      navigation_source: "navbar",
    });
  };

  const handleEventsClick = () => {
    posthog.capture("nav_events_clicked", {
      navigation_source: "navbar",
    });
  };

  const handleCreateEventClick = () => {
    posthog.capture("nav_create_event_clicked", {
      navigation_source: "navbar",
    });
  }; 

  return (
    <header>
      <nav>
        <Link href="/" className="logo" onClick={handleLogoClick}>
          <Image src="/icons/logo.png" alt="logo" width={24} height={24} />

          <p>DevEvent</p>
        </Link>

        <ul>
          <Link href="/" onClick={handleHomeClick}>Home</Link>
          <Link href="/" onClick={handleEventsClick}>Events</Link>
          <Link href="/" onClick={handleCreateEventClick}>Create Event</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
