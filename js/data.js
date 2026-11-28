/* M-CAN content data. Edit this file to add or change items: every page reads from it.
   Each news/publication/multimedia item needs a unique id (used in the post page address).
   Optional "content": ["Paragraph 1", "Paragraph 2"] fills the post page; without it the excerpt is shown.
   Partners: "logo" is the file in the logos/ folder; "url" is the partner website (optional).
   To add a partner, save its logo in logos/ and add a line here. */
window.MCAN = {
  pageSize: 6, /* items per page on the News, Publications and Multimedia pages */
  news: [
    { id: "mcaw-2023-lets-walk-about-it-2026", title: "Myanmar Climate Action Week 2023: Let’s Walk About It!", date: "2026-07-31", tag: "News & Events", url: "https://myanmar-can.com/myanmar-climate-action-week-2023-lets-walk-about-it/", excerpt: "" },
    { id: "mcaw-2023-lets-walk-about-it", title: "Myanmar Climate Action Week 2023: Let’s Walk About It!", date: "2023-09-24", tag: "News & Events", url: "https://myanmar-can.com/iutc-training/", excerpt: "Climate change remains today, in Myanmar and throughout the world, an existential threat. UN-Habitat, in collaboration with other development partners,…" },
    { id: "mcaw-2024-building-resilience", title: "Building Resilience in a Polycrisis: A Successful Myanmar Climate Action Week (MCAW) 2024", date: "", tag: "UN-Habitat", url: "https://fukuoka.unhabitat.org/information/7179", excerpt: "UN-Habitat Myanmar and its partners concluded MCAW 2024, with more than 20 M-CAN member organizations taking part." },
    { id: "wuf12-building-resilience", title: "Building Resilience in a Polycrisis in Myanmar: UN-Habitat Myanmar and M-CAN at WUF12", date: "", tag: "UN-Habitat", url: "https://fukuoka.unhabitat.org/information/7536", excerpt: "M-CAN members joined UN-Habitat Myanmar to represent Myanmar at the Twelfth Session of the World Urban Forum." }
  ],
  publications: [
    { id: "nbs-practice-compendium", title: "Nature-Based Solutions for Climate Adaptation in Myanmar: A Practice Compendium and MCAN Recommendations", year: "2026", tag: "Report", url: "https://www.iied.org/22737g", excerpt: "A practice compendium with recommendations from the Myanmar Climate Action Network, available through IIED." }
  ],
  multimedia: [
    { id: "un-habitat-myanmar-youtube", title: "UN-Habitat Myanmar on YouTube", tag: "Video channel", url: "https://www.youtube.com/@un-habitatmyanmar4961", excerpt: "Watch videos, webinars and event recordings." }
  ],
  partners: [
    { name: "AES Myanmar", logo: "logos/aes-myanmar.png", url: "https://www.aesmyanmarcmi.org/" },
    { name: "Back To Nature", logo: "logos/back-to-nature.jpg", url: "https://www.linkedin.com/company/back-to-nature-myanmar/?originalSubdomain=mm" },
    { name: "Blue Temple", logo: "logos/blue-temple.jpg", url: "https://www.blue-temple.com" },
    { name: "Cynthia Design", logo: "logos/cynthia-design.jpg" },
    { name: "Housing Now", logo: "logos/housing-now.jpg", url: "https://www.housing-now.org" },
    { name: "Let’s Do It Myanmar", logo: "logos/lets-do-it-myanmar.png", url: "https://www.facebook.com/LetsDoitMyanmar/" },
    { name: "MIMU", logo: "logos/mimu.png", url: "https://themimu.info/" },
    { name: "Myanmar Underwater Organization", logo: "logos/myanmar-underwater-organization.jpg", url: "https://coralmyanmar.com/" },
    { name: "Myanmar Water Academy", logo: "logos/myanmar-water-academy.jpg", url: "https://www.myanmarwatersacademy.com/" },
    { name: "Yoma", logo: "logos/yoma.jpg", url: "https://yomastrategic.com/" },
    { name: "MYANWEN", logo: "logos/myanwen.png", url: "https://www.myanwen.org/" }
  ]
};
