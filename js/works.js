/*
  THE ONLY FILE TO EDIT FOR YOUR PROJECTS.
  Every block between { } is one project. Clicking it on the site opens its pop-up.

  section : "films", "ads", "music", "communications" (Campaigns & PR) or "events" (Events & Activations)
  title   : name of the project
  client  : brand or artist (shown under the thumbnail)
  label   : optional line under the title inside the pop-up, instead of the client
  home    : true to show it on the Home page too

  header  : what sits at the top of the pop-up: "video" or "photos"
  video   : a file in assets/videos (.mp4), or a YouTube, Vimeo, Google Drive or Instagram reel link (Drive files must be shared with "anyone with the link")
  photos  : picture files, e.g. ["assets/photos/event-1.jpg", "assets/photos/event-2.jpg"]
            Put the files in the assets/photos folder first.
  (If you have both, the one you did not pick as header appears lower in the pop-up.)

  about   : a few lines about the project
  credits : who did what. Type the name between the quotes. Empty ones are hidden.
            Add any other job the same way:  "Stylist": "Name",

  still   : the picture on the page itself (16:9). Empty uses the first photo.
  preview : optional short silent clip that plays when the mouse is over the picture (phones: as you scroll).
  focus   : which height of a tall still to show, from "0%" (top) to "100%" (bottom).

  Keep the quotes and the commas as they are.
*/
window.WORKS = [
  {
    section: "ads", title: "In their relief, there's life", client: "CARE Egypt", home: true,
    header: "video", video: "https://drive.google.com/file/d/1KhmcS_ILTzfiSDgyQdmY9orRdV_W3N4x/view", photos: [],
    about: "The scariest monster is isolation. The most powerful exorcism is community.\n\nHow women create a circle of relief and recovery for refugees, driving out the ghosts of the past.\n\nPart of CARE Egypt's \"In their life, there's life\" campaign, bringing the pillars of UN Security Council Resolution 1325 to life. Copy 4 of 4.",
    credits: { "Director": "Feisal Emad Al-Deen", "DOP": "Mina Ezzat", "Creative Direction": "Feisal Emad Al-Deen", "Copywriting": "Shimaa Marie", "Executive Producer": "Adham Belal", "Producer": "Mohamed Bakr", "Line Producer": "Dina Ali", "1st AD": "Mona Salama", "2nd AD": "Abdallah Muhammed & Seif Shammakh", "1st AC": "Tarek Ehab", "Art Director": "Emad Dawoud", "Assistant Art Director": "SAKKA", "Stylist": "Rwan Hisham", "Make-up & Hair": "Pluto", "Sound Engineer & Designer": "Ali Tony", "Video Editor": "Mo'men Mansour", "Post House": "Okhtbout", "Voice Over": "Salwa Aly", "Casting": "People Casting Agency", "Agency": "Cycle Middle East" },
    still: "assets/stills/care-relief-wide.jpg", focus: "19%"
  },
  {
    section: "ads", title: "In their protection, there's life", client: "CARE Egypt", home: true,
    header: "video", video: "https://drive.google.com/file/d/1N6qZ0Pyk3oTGf0bZXg52e_AI8VkUEasA/view", photos: [],
    about: "Not all monsters hide in the dark. Sometimes, the darkness itself is the monster.\n\nThe story of a mother who fought for streetlights to guarantee a safer journey home for everyone.\n\nPart of CARE Egypt's \"In their life, there's life\" campaign, bringing the pillars of UN Security Council Resolution 1325 to life. Copy 3 of 4.",
    credits: { "Director": "Feisal Emad Al-Deen", "DOP": "Mina Ezzat", "Creative Direction": "Feisal Emad Al-Deen", "Copywriting": "Shimaa Marie", "Executive Producer": "Adham Belal", "Producer": "Mohamed Bakr", "Line Producer": "Dina Ali", "1st AD": "Mona Salama", "2nd AD": "Abdallah Muhammed & Seif Shammakh", "1st AC": "Tarek Ehab", "Art Director": "Emad Dawoud", "Assistant Art Director": "SAKKA", "Stylist": "Rwan Hisham", "Make-up & Hair": "Pluto", "Sound Engineer & Designer": "Ali Tony", "Video Editor": "Mo'men Mansour", "Post House": "Okhtbout", "Voice Over": "Salwa Aly", "Casting": "People Casting Agency", "Agency": "Cycle Middle East" },
    still: "assets/stills/care-protection-wide.jpg", focus: "25%"
  },
  {
    section: "ads", title: "In their peace, there's life", client: "CARE Egypt", home: true,
    header: "video", video: "https://drive.google.com/file/d/1Ze-ifutNdPpC_Xnl22BqEPaoUGIj7386/view", photos: [],
    about: "The strongest spells don't conjure fantasy; they reveal a hidden truth. And the truth is, no woman should be forced to choose between her career and her right to motherhood.\n\nWe cast our creative spell to help break this injustice.\n\nPart of CARE Egypt's \"In their life, there's life\" campaign, bringing the pillars of UN Security Council Resolution 1325 to life. Copy 2 of 4.",
    credits: { "Director": "Feisal Emad Al-Deen", "DOP": "Mina Ezzat", "Creative Direction": "Feisal Emad Al-Deen", "Copywriting": "Shimaa Marie", "Executive Producer": "Adham Belal", "Producer": "Mohamed Bakr", "Line Producer": "Dina Ali", "1st AD": "Mona Salama", "2nd AD": "Abdallah Muhammed & Seif Shammakh", "1st AC": "Tarek Ehab", "Art Director": "Emad Dawoud", "Assistant Art Director": "SAKKA", "Stylist": "Rwan Hisham", "Make-up & Hair": "Pluto", "Sound Engineer & Designer": "Ali Tony", "Video Editor": "Mo'men Mansour", "Post House": "Okhtbout", "Voice Over": "Salwa Aly", "Casting": "People Casting Agency", "Agency": "Cycle Middle East" },
    still: "assets/stills/care-peace-wide.jpg", focus: "27%"
  },
  {
    section: "ads", title: "In their participation, there's life", client: "CARE Egypt", home: true,
    header: "video", video: "https://drive.google.com/file/d/1zt5SIj-ytmEuSYOJ3tqYFfEwcasjn33U/view", photos: [],
    about: "Not all monsters have fangs and claws. The most challenging ones we face are injustice and silence.\n\nPart of CARE Egypt's \"In their life, there's life\" campaign, bringing the pillars of UN Security Council Resolution 1325 to life. Copy 1 of 4.",
    credits: { "Director": "Feisal Emad Al-Deen", "DOP": "Mina Ezzat", "Creative & Copywriting": "Shimaa Marie & Feisal Emad Al-Deen", "Executive Producer": "Adham Belal", "Producer": "Mohamed Bakr", "Line Producer": "Dina Ali", "1st AD": "Mona Salama", "2nd AD": "Abdallah Muhammed & Seif Shammakh", "1st AC": "Tarek Ehab", "Art Director": "Emad Dawoud", "Stylist": "Rwan Hisham", "Make-up & Hair": "Pluto", "Sound Engineer & Designer": "Ali Tony", "Video Editor": "Mo'men Mansour", "Post House": "LowRes", "Voice Over": "Salwa Aly", "Casting": "People Casting Agency", "Agency": "Cycle Middle East" },
    still: "assets/stills/care-participation-wide.jpg", focus: "26%"
  },

  {
    section: "ads", title: "Al-Nas Hospital", client: "Al-Nas Hospital", home: false,
    header: "video", video: "https://drive.google.com/file/d/1MCHECpxBbE2EAXu6xZBuFh8rp4UI-aHA/view", photos: [],
    about: "",
    credits: {},
    still: "assets/stills/al-nas-hospital.jpg"
  },
  {
    section: "ads", title: "Meals & More App", client: "Meals & More App", home: false,
    header: "video", video: "https://drive.google.com/file/d/13TjdjUY0wUx9Ty-rkHlWnyggrqbynRG0/view", photos: [],
    about: "",
    credits: {},
    still: "assets/stills/meals-and-more.jpg"
  },
  {
    section: "music", title: "Meteab W El Safty", client: "Abdelrahman Salem", home: false,
    header: "video", video: "assets/videos/meteab-w-el-safty.mp4", photos: [],
    about: "",
    credits: { "Artists": "Boodie Wit Da Hoodie x Etto", "Director": "Feisal Emad Al-Deen", "DOP": "Islam El-Desouky", "Executive Director": "Abdallah Muhammed", "Assistant Director": "Amr Ali", "Video Editor": "Mo'men Mansour", "Camera & Lights": "Abdo", "Music Production": "Etto", "Mixing & Mastering": "Tayyab Noah" },
    still: "assets/stills/meteab-full.jpg", preview: "assets/previews/meteab.mp4?v=1"
  },
  {
    section: "music", title: "The Soil of My Homeland", client: "Hazem Elwafaey", home: false,
    header: "video", video: "https://www.youtube.com/watch?v=7RW2wmY6ECM", photos: [],
    about: "",
    credits: { "Directors": "Hazem Elwafaey & Feisal Emad Al-Deen", "DOP & Editor": "Feisal Emad Al-Deen", "Lyrics, Music & Vocals": "Hazem Elwafaey", "Arrangement & Sound": "Mohamed El-Sayed (me-verick)", "Typography": "Omar Khaled Galal", "Gaffer": "Ahmed Mohamed El-Sayed" },
    still: "assets/stills/hazem-profile.jpg", preview: "assets/previews/soil.mp4?v=1"
  },
  /* ---------- Films: from vimeo.com/thefeisal ---------- */
  {
    section: "films", title: "Olives' Leaves", client: "Documentary about Palestine", label: "Documentary about Palestine", home: false,
    header: "video", video: "assets/videos/olives-leaves.mp4", photos: [],
    about: "A short documentary on Palestine, told through interviews, archive footage and a poem by Youssef El-Qedra, a poet from Gaza.\n\n\"Don't stop talking about it, or the olive leaves will die.\"",
    credits: { "Directors": "Feisal Emad Al-Deen & Karam Akram", "Executive Producer": "Feisal Emad Al-Deen", "Producers": "Mohamed Bakr, Feisal Emad Al-Deen & Islam Desouky", "DOP": "Islam Desouky & Mohamed Shafy", "Executive Director": "Mohamed Bakr", "Post Producer": "Ahmed Ali", "Video Editor": "Ahmed Ehab Elmasry", "Film Music": "Marwan Fawzi", "Oud & Tarweda Remix": "Hesham Anas", "Design & Typography": "Omar Khaled Galal", "Transcription": "Dina Selim", "Post Production": "BEE Media Productions" },
    still: "assets/stills/olives-poster.jpg", preview: "assets/previews/olives-leaves.mp4?v=1"
  },
  {
    section: "films", title: "Generational Dialogue", client: "CARE Egypt x UNFPA Egypt", label: "Documentary / CARE Egypt x UNFPA Egypt", home: false,
    header: "video", video: "assets/videos/generational-dialogue.mp4", photos: [],
    about: "A short documentary from Abu Qurqas, Minya, for CARE Egypt and UNFPA Egypt: speak up, so that new generations of our daughters can live in peace.",
    credits: {},
    still: "assets/stills/dialogue-poster.jpg"
  },
  {
    section: "films", title: "The Keeper", client: "Documentary about Saqqara", home: false,
    header: "video", video: "https://vimeo.com/860736882", photos: [],
    about: "A journey between two worlds. A short documentary following Saeid, one of the head gatekeepers at Saqqara, through his daily routine as a father and a gatekeeper.",
    credits: { "Director": "Feisal Emad Al-Deen & Yara Nabil", "DOP": "Feisal Emad Al-Deen", "Camera Operator": "Yasmin Mahmoud", "Producer": "Nourhan Makhlouf", "Editor": "Malak Wahby & Feisal Emad Al-Deen", "Idea": "Seif Samer", "Writer": "Hla Osama", "1st AC": "Youssef Wahby", "1st AD": "Nada Grant", "2nd AD": "Mayar Abdelhamid", "Stylist": "Anissa", "Transcript": "Zeina Ahmed", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1719020571-547aea4e0c3ef55a3de649e6d831fa28e8a749fe7dfcbd03c8128782a0601aff-d_1280"
  },
  {
    section: "films", title: "Covid-19 vs. Youth Initiatives", client: "Danish Egyptian Dialogue Initiative (DEDI)", label: "Documentary / DEDI", home: false,
    header: "video", video: "https://vimeo.com/497747933", photos: [],
    about: "A short documentary for DEDI and Ambassadors for Dialogue Egypt.",
    credits: { "Director": "Feisal Emad Al-Deen", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1144434963-bf8df49afaeb40eba8f08c1da5e5a458f076d4b36b7fa2368c71d4c7ee55f901-d_1280"
  },
  {
    section: "films", title: "Those Who Face Violence", client: "Danish Egyptian Dialogue Initiative (DEDI)", label: "Documentary / DEDI", home: false,
    header: "video", video: "https://vimeo.com/502130679", photos: [],
    about: "A short documentary for DEDI, Ambassadors for Dialogue Egypt and the NUT initiative.",
    credits: { "Director": "Feisal Emad Al-Deen", "Voiceover": "Fattma Marouf", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1144427709-c4d155b3e91648e31c21176c1c46899b11ca3bc69a0459fb88e650e254983adc-d_1280"
  },
  {
    section: "films", title: "The Artistic World of Alley", client: "Danish Egyptian Dialogue Initiative (DEDI)", label: "Documentary / DEDI", home: false,
    header: "video", video: "https://vimeo.com/503487452", photos: [],
    about: "A short documentary for DEDI, Ambassadors for Dialogue Egypt and the Animation School, Jesuit Cairo.",
    credits: { "Director": "Feisal Emad Al-Deen", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1144431230-62307c4bafee770c501cf001205eaaa1bf6a84d566728d3d6d77036bcd3f2f54-d_1280"
  },
  {
    section: "films", title: "Art for Development", client: "Danish Egyptian Dialogue Initiative (DEDI)", label: "Documentary / DEDI", home: false,
    header: "video", video: "https://vimeo.com/576629639", photos: [],
    about: "A short documentary for DEDI, Ambassadors for Dialogue Egypt and the Mortagal Team.",
    credits: { "Director": "Feisal Emad Al-Deen", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1192903314-ffddef9cb383638953ad1e981851898bf9e927e3aa41c177560237d78efb6518-d_1280"
  },
  {
    section: "films", title: "Can Education Be Entertaining?", client: "Danish Egyptian Dialogue Initiative (DEDI)", label: "Documentary / DEDI", home: false,
    header: "video", video: "https://vimeo.com/576628914", photos: [],
    about: "A short documentary for DEDI and Ambassadors for Dialogue Egypt.",
    credits: { "Director": "Feisal Emad Al-Deen", "Camera Operator": "El-Ezzaby", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1192904296-ee09979d67d45687d1164d8df58093f5eadde6bcb9322c8c026b4c71b8476b81-d_1280"
  },
  {
    section: "films", title: "Entertaining Educator", client: "Danish Egyptian Dialogue Initiative (DEDI)", label: "Documentary / DEDI", home: false,
    header: "video", video: "https://vimeo.com/576627344", photos: [],
    about: "About an initiative from the 2019 Edutainment Academy, working with the edutainment methodology.",
    credits: { "Director": "Feisal Emad Al-Deen", "Editor": "El-Ezzaby", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1282581655-b2a2e5aefbaa2ec7b86c9c56a5b5059c5c4dc3798e6d21809_1280"
  },
  {
    section: "films", title: "Ceramics and Dialogue", client: "Ambassadors for Dialogue Egypt", label: "Documentary / ADE", home: false,
    header: "video", video: "https://vimeo.com/576626007", photos: [],
    about: "A short documentary for Ambassadors for Dialogue Egypt.",
    credits: { "Director": "Feisal Emad Al-Deen", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1192827693-278ef941b80f7a8b7a2ea0f14b04add8a45ce0ad1de5be1f0cd4865cbf6640ec-d_1280"
  },
  {
    section: "films", title: "Life with No Communication", client: "Danish Youth Council", label: "Documentary / DYC", home: false,
    header: "video", video: "https://vimeo.com/576661812", photos: [],
    about: "A short documentary for the Danish Youth Council and Ambassadors for Dialogue Egypt.",
    credits: { "Director": "Ahmed Tag & Ahmed Feisal", "DOP": "Ahmed Tag El-Deen", "Editor": "Ahmed Feisal", "Colourist": "Ahmed Feisal", "Production House": "Boho Monsters" },
    still: "https://i.vimeocdn.com/video/1192899138-dd798621362e97ec4ecbba244ebfaa7f04ae289c94dd6cf45819396fb3adc22d-d_1280"
  },

  /* ---------- Events: replace these examples ---------- */
  {
    section: "events", title: "Event title", client: "Client", home: false,
    header: "photos", video: "", photos: [],
    about: "A few lines about the event go here.",
    credits: { "Event Manager": "Name", "Director": "Name", "DOP": "Name", "Project Coordinator": "Name", "Usher": "Name" },
    still: ""
  },
  {
    section: "events", title: "Event title", client: "Client", home: false,
    header: "photos", video: "", photos: [],
    about: "A few lines about the event go here.",
    credits: { "Event Manager": "Name", "Director": "Name", "DOP": "Name", "Project Coordinator": "Name", "Usher": "Name" },
    still: ""
  },
  {
    section: "events", title: "Event title", client: "Client", home: false,
    header: "video", video: "", photos: [],
    about: "A few lines about the event go here.",
    credits: { "Event Manager": "Name", "Director": "Name", "DOP": "Name", "Project Coordinator": "Name", "Usher": "Name" },
    still: ""
  },

  /* ---------- Activations (on Events & Activations): replace these examples ---------- */
  {
    section: "events", title: "Activation title", client: "Client", home: false,
    header: "photos", video: "", photos: [],
    about: "A few lines about the activation go here.",
    credits: { "Event Manager": "Name", "Creative": "Name", "Project Coordinator": "Name", "Usher": "Name" },
    still: ""
  },
  {
    section: "events", title: "Activation title", client: "Client", home: false,
    header: "photos", video: "", photos: [],
    about: "A few lines about the activation go here.",
    credits: { "Event Manager": "Name", "Creative": "Name", "Project Coordinator": "Name", "Usher": "Name" },
    still: ""
  },
  {
    section: "events", title: "Activation title", client: "Client", home: false,
    header: "photos", video: "", photos: [],
    about: "A few lines about the activation go here.",
    credits: { "Event Manager": "Name", "Creative": "Name", "Project Coordinator": "Name", "Usher": "Name" },
    still: ""
  },

  /* ---------- Campaigns & PR: replace these examples ---------- */
  {
    section: "communications", title: "Campaign title", client: "Client", home: false,
    header: "photos", video: "", photos: [],
    about: "A few lines about the campaign go here.",
    credits: { "PR & Communications": "Name", "Copywriter": "Name", "Creative": "Name", "Project Coordinator": "Name" },
    still: ""
  },
  {
    section: "communications", title: "Campaign title", client: "Client", home: false,
    header: "photos", video: "", photos: [],
    about: "A few lines about the campaign go here.",
    credits: { "PR & Communications": "Name", "Copywriter": "Name", "Creative": "Name", "Project Coordinator": "Name" },
    still: ""
  },
  {
    section: "communications", title: "Campaign title", client: "Client", home: false,
    header: "photos", video: "", photos: [],
    about: "A few lines about the campaign go here.",
    credits: { "PR & Communications": "Name", "Copywriter": "Name", "Creative": "Name", "Project Coordinator": "Name" },
    still: ""
  }
];
