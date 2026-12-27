/**
 * ============================================================================
 * CONFERENCE CONFIGURATION FILE — BRUCEFEST 2027
 * "Gravity Across Scales: from the early Universe to SMBHs"
 * ============================================================================
 *
 * Edit this file on GitHub to update speakers, session topics/chairs,
 * hotel booking instructions, or the external registration and payment URLs.
 */

window.CONFERENCE_CONFIG = {
  event: {
    title: "Gravity Across Scales",
    subtitle: "from the early Universe to SMBHs",
    dedication: "A conference celebrating the career of Bruce Allen",
    shortName: "BruceFest 2027",
    datesDisplay: "22–26 May 2027",
    datesFull: "Saturday, 22 May – Wednesday, 26 May 2027",
    startDateISO: "20270522",
    endDateISO: "20270527", // Exclusive end date for all-day calendar events (22-26 May inclusive)
    startDateHyphen: "2027-05-22",
    endDateHyphen: "2027-05-27",
    locationShort: "Hotel Continental Ischia · Ischia Island, Italy",
    calendarLocation: "Hotel Continental Ischia, Via Michele Mazzella 74, 80077 Ischia NA, Italy",
    siteUrl: "https://bruceallen.org/",
    heroImage: "assets/ischia.jpg",
    heroCaption: "Castello Aragonese, Ischia Island, Gulf of Naples",
    overviewParagraphs: [
      "From quantum fields in curved spacetime and cosmic strings to ground-based laser interferometry, distributed volunteer computing, and nanohertz pulsar timing arrays, gravitational physics connects phenomena across dozens of orders of magnitude. On the occasion of Bruce Allen’s retirement, colleagues, collaborators, and friends will gather on the island of Ischia to celebrate his career and explore gravitational physics across scales.",
      "The meeting will unfold over five full days, from Saturday, 22 May to Wednesday, 26 May 2027, and cover broad aspects of gravity—both theoretical and observational—astrophysics, and scientific computing. Held at the Hotel Continental Ischia (a short ferry ride from Naples, Italy), the venue provides a relaxed setting conducive to both scientific discussion and informal interaction, with opportunities to enjoy the surrounding landscape and community."
    ]
  },

  // Conference topics in display order
  topics: [
    "Curved spacetime QFT, (anti) de Sitter space",
    "Cosmic Strings",
    "LIGO searches and search-methods",
    "Clusters and HP computing, Volunteer Distributed Computing",
    "Discovering new pulsars",
    "PTAs"
  ],

  tribute: {
    heading: "In Honor of Bruce Allen",
    image: "assets/bruce-allen.jpg",
    imageCaption: "Bruce Allen at the Max Planck Institute for Gravitational Physics (AEI Hannover)",
    profileUrl: "https://www.aei.mpg.de/1460447/prof-bruce-allen",
    profileLabel: "AEI Hannover Profile",
    paragraphs: [
      "Over four decades—from his doctoral work at Cambridge and faculty years at the University of Wisconsin–Milwaukee to his leadership as Director at the Max Planck Institute for Gravitational Physics (Albert Einstein Institute) in Hannover—Bruce Allen has shaped how gravitational waves and relativistic astrophysics are theorized, computed, and observed. His work spans vacuum states in de Sitter space and cosmic string radiation, foundational methods for LIGO data analysis and stochastic background searches, the creation of Einstein@Home and high-performance scientific clusters, the discovery of radio and gamma-ray pulsars, and the theory of pulsar timing array correlations. This conference brings together scientists from across all of these fields to celebrate his career and look ahead to the next questions in gravitational physics."
    ]
  },

  speakers: {
    wip: false,
    wipText: "The list of invited speakers is currently in preparation (work in progress) and will be posted here as confirmations are received.",
    // Add confirmed speakers here: { name: "First Last", affiliation: "Institution" }
    confirmedList: [
      { name: "Colin Clark", affiliation: "Max Planck Institute for Gravitational Physics, Hannover, Germany" },
      { name: "Joe Romano", affiliation: "University of Texas Rio Grande Valley, USA" },
      { name: "Xavier Siemens", affiliation: "Oregon State University, USA" },
      { name: "David P. Anderson", affiliation: "UC Berkeley, USA" },
      { name: "Adrian Ottewill", affiliation: "University College Dublin, Ireland" },
      { name: "Vicky Kalogera", affiliation: "Northwestern University, USA" },
      { name: "Paul Shellard", affiliation: "University of Cambridge, UK" },
      { name: "Patrick Brady", affiliation: "University of Wisconsin–Milwaukee, USA" }
    ]
  },

  schedule: {
    wip: true,
    wipText: "The meeting will unfold over five full days (Saturday, 22 May – Wednesday, 26 May 2027). The detailed timetable is currently under construction; session topics and chairs will be filled in below as the program is finalized.",
    sessions: [
      { sessionName: "Morning Session I", topic: "To be determined", chair: "TBD" },
      { sessionName: "Afternoon Session I", topic: "To be determined", chair: "TBD" },
      { sessionName: "Morning Session II", topic: "To be determined", chair: "TBD" },
      { sessionName: "Afternoon Session II", topic: "To be determined", chair: "TBD" },
      { sessionName: "Morning Session III", topic: "To be determined", chair: "TBD" },
      { sessionName: "Afternoon Session III", topic: "To be determined", chair: "TBD" }
    ]
  },

  registration: {
    wip: false,
    wipText: "",
    // Google Form: registration + optional abstract submission
    registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSem4mCKk_mbOS0mNzFZCWMX7aEjjkkhTVv5x3lBuqUrYwrVcQ/viewform",
    registrationLabel: "Register & Submit an Abstract",
    paymentUrl: "payment.html",
    paymentLabel: "Conference Fee Payment (Bank Transfer)",
    hotelFormUrl: "https://drive.google.com/file/d/1mJR4oILN-okTUGZLr6GUnHPtqiFK-8bs/view?usp=sharing",
    hotelFormLabel: "Hotel Booking Form (PDF)",
    rows: [
      { label: "Registration", value: "Open — register via the online form. Registration closes on 3 May 2027." },
      { label: "Early-bird fee", value: "€280 — registration and payment by 1 February 2027" },
      { label: "Regular fee", value: "€320 — 2 February to 3 May 2027" },
      { label: "Abstract submission", value: "Optional, through the registration form (paying the fee is not required to submit). Deadline: 15 March 2027. You can add or update an abstract later using the “Edit response” link in your confirmation email." },
      { label: "Registration & payment", value: "Registering and paying are two separate steps. Your registration is confirmed once we have received your conference fee payment, so you are welcome to register first and pay afterwards." },
      { label: "Fee payment", value: "By bank transfer in euro to ARAP (Associazione Romana per le Astroparticelle). See the payment page for bank details." },
      { label: "Hotel booking", value: "Booked and paid directly with Hotel Continental Ischia, separately from the conference fee. Send the hotel booking form (PDF) by 22 March 2027 to guarantee the conference rates: €170/night single, €220/night double (total for two people), breakfast and dinner included." }
    ]
  },

  venueAndTravel: {
    venueName: "Hotel Continental Ischia",
    venueUrl: "https://www.hotelcontinentalischia.it/en/",
    islandMapUrl: "https://maps.app.goo.gl/8rX2ijPEhHPXnoXb8",
    venueParagraphs: [
      "The conference will take place at the Hotel Continental Ischia, located in Ischia Porto on the island of Ischia in the Gulf of Naples.",
      "The hotel offers participants a special conference room rate that includes breakfast, dinner, and access to the spa facilities. Lunch tickets are available for purchase. The hotel will host the meeting’s discussions and activities, and we ask everyone to stay there."
    ],
    venueWipText: "",
    hotelBooking: [
      "We ask all participants to stay at the Hotel Continental Ischia for the duration of the conference, which has been conceived as a residential meeting. Conference rates: €170 per night for a Classic double room for single use, €220 per night for a Classic twin/double room for two people; both include breakfast, dinner, Wi-Fi, service and 10% VAT. Lunch tickets can be purchased for €30 per person.",
      "How to book: fill out the hotel booking form (PDF) and email it directly to booking@hotelcontinentalischia.it by 22 March 2027. After that date room availability and rates are not guaranteed.",
      "How to pay: the hotel is paid directly, separately from the conference fee. Once the hotel confirms your booking, a deposit of one night is due, either by credit card through a secure payment link the hotel emails you, or by bank transfer to the hotel (account details are on the booking form). The remaining balance is paid at check-in, and the city tax (€5 per adult per night) is paid at the front desk at check-out. The deposit is refunded only for written cancellations received before 1 May 2027."
    ],
    directions: [
      {
        title: "By Air or High-Speed Rail to Naples",
        text: "Fly into Naples International Airport (NAP) or take a high-speed train (Frecciarossa or Italo) from Rome Termini to Napoli Centrale (approx. 70 minutes)."
      },
      {
        title: "Transfer to the Naples Ferry Terminals",
        text: "From Naples Airport, the Alibus shuttle and airport taxis run directly to Molo Beverello (hydrofoils) and Calata Porta di Massa (ferries). From Napoli Centrale, take Metro Line 1 to 'Municipio' (adjacent to Molo Beverello) or a short taxi ride."
      },
      {
        title: "Ferry & Hydrofoil to Ischia Porto",
        text: "High-speed passenger hydrofoils (Alilauro, SNAV) depart from Molo Beverello to Ischia Porto (approx. 50 minutes), and ferries (Caremar, Medmar) depart from Calata Porta di Massa (approx. 75–85 minutes). Hotel Continental Ischia (Via Michele Mazzella 74) is in Ischia Porto, about a 5-minute taxi/bus ride or a 15-minute walk from the port."
      }
    ]
  },

  committees: {
    soc: [
      { name: "Duncan Brown", affiliation: "Syracuse University" },
      { name: "Robert Caldwell", affiliation: "Dartmouth College" },
      { name: "Irene Di Palma", affiliation: "Sapienza Università di Roma" },
      { name: "Stephen Fairhurst", affiliation: "Cardiff University" },
      { name: "Badri Krishnan", affiliation: "Radboud University Nijmegen & AEI Hannover" },
      { name: "Alex Nitz", affiliation: "Syracuse University" },
      { name: "Maria Alessandra Papa", affiliation: "AEI Hannover & Leibniz University Hannover" },
      { name: "Xavier Siemens", affiliation: "Oregon State University" }
    ],
    coordination: [
      {
        name: "Gabriele Richardson",
        role: "Conference Organization & Administration",
        affiliation: "Max Planck Institute for Gravitational Physics (Albert Einstein Institute), Hannover"
      }
    ]
  }
};
