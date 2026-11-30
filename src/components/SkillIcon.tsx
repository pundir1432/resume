"use client";

import * as React from "react";

export function SkillIcon({
  name,
  accent,
}: {
  name: string;
  accent: string;
}) {
  switch (name) {
    case "React.js":
    case "React-Bootstrap":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle cx="12" cy="12" r="2.2" fill={accent} />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke={accent}
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke={accent}
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke={accent}
            strokeWidth="1.5"
          />
        </svg>
      );

    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle
            cx="12"
            cy="12"
            r="9.5"
            stroke={accent}
            strokeWidth="1.6"
          />
          <path
            d="M9 16V8l8.2 10.5M15 8v4.5"
            stroke={accent}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "JavaScript (ES6+)":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke={accent}
            strokeWidth="1.6"
          />
          <path
            d="M10.5 11v4.2a1.6 1.6 0 0 1-3.1.4M16.5 11.8c-.4-.7-1.1-1-1.9-1-1 0-1.7.5-1.7 1.3 0 .8.6 1.1 1.7 1.4 1.1.3 2 .7 2 1.8 0 1-.8 1.7-2 1.7-1.1 0-1.9-.5-2.3-1.3"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M4.5 4h15l-1.4 13.8L12 20l-6.1-2.2L4.5 4Z"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5h7l-.3 2.5H9l.3 2.8 2.7.9 2.7-.9.2-1.8"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M4.5 4h15l-1.4 13.8L12 20l-6.1-2.2L4.5 4Z"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 8.5h7.6l-3.4 2.7h3.1l-.4 3.4-3.1 1-3.1-1-.2-1.4"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Redux":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M15.2 6.8a5.4 5.4 0 0 0-7.7 4.4M8.3 15.8a5.4 5.4 0 0 0 8.5-3M12 6.2a5.4 5.4 0 0 1 4.2 8.7"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="15.4" cy="6.8" r="1.5" fill={accent} />
          <circle cx="7.4" cy="14.8" r="1.5" fill={accent} />
          <circle cx="16.5" cy="14.5" r="1.5" fill={accent} />
        </svg>
      );

    case "Node.js":
    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9 14.5v-5l6 5v-5"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 3c3.6 3.7 5 6.8 5 10.1 0 3-1.9 5.3-5 6.9-3.1-1.6-5-3.9-5-6.9C7 9.8 8.4 6.7 12 3Z"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.5v13"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Bootstrap 5":
    case "Material UI":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect
            x="3.5"
            y="4"
            width="17"
            height="16"
            rx="4"
            stroke={accent}
            strokeWidth="1.6"
          />
          <path
            d="M8.5 16V8l3.5 4.2L15.5 8v8"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Socket.io (WebSocket)":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke={accent}
            strokeWidth="1.6"
          />
          <path
            d="M13 6.8 8.8 12.5h3.5L11 17.2l4.2-5.7h-3.5L13 6.8Z"
            fill={accent}
          />
        </svg>
      );

    case "Fetch API":
    case "Axios":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M7 8h10l-3-3M17 16H7l3 3"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="5.5" cy="8" r="1.2" fill={accent} />
          <circle cx="18.5" cy="16" r="1.2" fill={accent} />
        </svg>
      );

    case "Stripe":
    case "Razorpay":
    case "PayPal & Google Pay":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect
            x="3"
            y="5.5"
            width="18"
            height="13"
            rx="3"
            stroke={accent}
            strokeWidth="1.6"
          />
          <path d="M3 10h18" stroke={accent} strokeWidth="1.6" />
          <path
            d="M7 14.5h4"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Git":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle cx="7" cy="6.5" r="2" stroke={accent} strokeWidth="1.6" />
          <circle cx="7" cy="17.5" r="2" stroke={accent} strokeWidth="1.6" />
          <circle cx="17" cy="9.5" r="2" stroke={accent} strokeWidth="1.6" />
          <path
            d="M7 8.5v7M9 7.2c3.2.5 5 1.1 6 1.7"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Postman":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke={accent}
            strokeWidth="1.6"
          />
          <path
            d="M9 15 15.5 8.5M11 8.5h4.5V13"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M8.5 8 4 12l4.5 4M15.5 8 20 12l-4.5 4M13.5 6l-3 12"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default SkillIcon;
