const songs = [
  { id: 1,  songName: "Tum Hi Ho",           subtitle: "Arijit Singh",                             poster: "images/1.jpg",  audioSrc: "songs/1.mp3",  genre: "Romantic"    },
  { id: 2,  songName: "Chikni Chameli",      subtitle: "Shreya Ghoshal",                           poster: "images/2.jpg",  audioSrc: "songs/2.mp3",  genre: "Dance"       },
  { id: 3,  songName: "Alone",               subtitle: "Alan Walker",                              poster: "images/3.jpg",  audioSrc: "songs/3.mp3",  genre: "Electronic"  },
  { id: 4,  songName: "Shape of You",        subtitle: "Ed Sheeran",                               poster: "images/4.jpg",  audioSrc: "songs/4.mp3",  genre: "Pop"         },
  { id: 5,  songName: "Millionaire",         subtitle: "Yo Yo Honey Singh",                        poster: "images/5.jpg",  audioSrc: "songs/5.mp3",  genre: "Hip-Hop"     },
  { id: 6,  songName: "O Maahi",             subtitle: "Arijit Singh, Irshad Kamil",               poster: "images/6.jpg",  audioSrc: "songs/6.mp3",  genre: "Romantic"    },
  { id: 7,  songName: "Dilliwaali Girlfriend", subtitle: "Sunidhi Chauhan, Pritam, Arijit Singh",  poster: "images/7.jpg",  audioSrc: "songs/7.mp3",  genre: "Bollywood"   },
  { id: 8,  songName: "Chaleya",             subtitle: "Anirudh Ravichander, Arijit Singh, Shilpa Rao", poster: "images/8.jpg",  audioSrc: "songs/8.mp3",  genre: "Romantic"    },
  { id: 9,  songName: "Sajna Ve Sajna",      subtitle: "Sunidhi Chauhan, Divya Kumar",             poster: "images/9.jpg",  audioSrc: "songs/9.mp3",  genre: "Punjabi"     },
  { id: 10, songName: "Kesariya",            subtitle: "Arijit Singh",                             poster: "images/10.jpg", audioSrc: "songs/10.mp3", genre: "Romantic"    },
  { id: 11, songName: "Deva Deva",           subtitle: "Arijit Singh, Jonita Gandhi",              poster: "images/11.jpg", audioSrc: "songs/11.mp3", genre: "Devotional"  },
  { id: 12, songName: "Naatu Naatu",         subtitle: "Rahul Sipligunj, Kaala Bhairava",           poster: "images/12.jpg", audioSrc: "songs/12.mp3", genre: "Folk"        },
  { id: 13, songName: "Leke Prabhu Ka Naam", subtitle: "Pritam, Arijit Singh, Nikhita Gandhi",     poster: "images/13.jpg", audioSrc: "songs/13.mp3", genre: "Dance"       },
  { id: 14, songName: "Taras - from Munjya", subtitle: "Jasmine Sandlas, Sachin–Jigar",            poster: "images/14.jpg", audioSrc: "songs/14.mp3", genre: "Bollywood"   },
  { id: 15, songName: "Rangisari",           subtitle: "Kanishk Seth, Kavita Seth",                poster: "images/15.jpg", audioSrc: "songs/15.mp3", genre: "Fusion"      },
  { id: 16, songName: "Tu Hain Toh Main Hoon", subtitle: "Arijit Singh, Irshad Kamil",              poster: "images/16.jpg", audioSrc: "songs/16.mp3", genre: "Romantic"    },
  { id: 17, songName: "Raanjhan",            subtitle: "Sachet-Parampara",                         poster: "images/17.jpg", audioSrc: "songs/17.mp3", genre: "Romantic"    },
  { id: 18, songName: "Millionaire",         subtitle: "Yo Yo Honey Singh",                        poster: "images/18.jpg", audioSrc: "songs/18.mp3", genre: "Hip-Hop"     },
  { id: 19, songName: "Raataan Lambiyan",    subtitle: "Jubin Nautiyal, Asees Kaur",                poster: "images/19.jpg", audioSrc: "songs/19.mp3", genre: "Romantic"    },
  { id: 20, songName: "Param Sundari",       subtitle: "A.R. Rahman, Shreya Ghoshal",               poster: "images/20.jpg", audioSrc: "songs/20.mp3", genre: "Dance"       },
  { id: 21, songName: "Shanivaar Raati",     subtitle: "Sajid-Wajid, Arijit Singh",                 poster: "images/21.jpg", audioSrc: "songs/21.mp3", genre: "Party"       },
  { id: 22, songName: "Aaj Ki Raat",         subtitle: "Amitabh Bhattacharya, Sachin-Jigar",        poster: "images/22.jpg", audioSrc: "songs/22.mp3", genre: "Bollywood"   },
  { id: 23, songName: "Ishq Hai",            subtitle: "Anurag Saikia",                             poster: "images/23.jpg", audioSrc: "songs/23.mp3", genre: "Romantic"    },
  { id: 24, songName: "Pehle Bhi Main",      subtitle: "Vishal Mishra",                            poster: "images/24.jpg", audioSrc: "songs/24.mp3", genre: "Romantic"    },
  { id: 25, songName: "Shree Hanuman Chalisa", subtitle: "Hariharan, Gulshan Kumar",                poster: "images/25.jpg", audioSrc: "songs/25.mp3", genre: "Devotional"  },
  { id: 26, songName: "Aayiye Ram Ji",       subtitle: "Shreya Ghoshal",                           poster: "images/26.jpg", audioSrc: "songs/26.mp3", genre: "Devotional"  },
  { id: 27, songName: "Maine Pi Rakhi Hai",  subtitle: "Shreya Ghoshal, Divya Kumar",              poster: "images/27.jpg", audioSrc: "songs/27.mp3", genre: "Party"       },
  { id: 28, songName: "Ram Siya Ram",        subtitle: "Sachet Tandon",                            poster: "images/28.jpg", audioSrc: "songs/28.mp3", genre: "Devotional"  },
  { id: 29, songName: "Tujhe Kitna Chahne Lage", subtitle: "Arijit Singh, Mithoon",                  poster: "images/29.jpg", audioSrc: "songs/29.mp3", genre: "Romantic"  },
  { id: 30, songName: "Matargashti",            subtitle: "Mohit Chauhan, A.R. Rahman",               poster: "images/30.jpg", audioSrc: "songs/30.mp3", genre: "Feel Good"   },
{ id: 31, songName: "Unknown Melody",         subtitle: "Anonymous Artist",                         poster: "images/31.jpg", audioSrc: "songs/31.mp3", genre: "Instrumental" },
{ id: 32, songName: "Hamesha & Forever",      subtitle: "Shankar-Ehsaan-Loy, Sonu Nigam, Shreya Ghoshal", poster: "images/32.jpg", audioSrc: "songs/32.mp3", genre: "Bollywood" },
{ id: 33, songName: "Hangover",               subtitle: "Meet Bros, Salman Khan, Shreya Ghoshal",   poster: "images/33.jpg", audioSrc: "songs/33.mp3", genre: "Romantic" },
{ id: 34, songName: "Hangover (Remix)",       subtitle: "Meet Bros, Salman Khan, Shreya Ghoshal",   poster: "images/34.jpg", audioSrc: "songs/34.mp3", genre: "Remix" },
{ id: 35, songName: "Hans Mat Pagli",         subtitle: "Sonu Nigam, Shreya Ghoshal",                poster: "images/35.jpg", audioSrc: "songs/35.mp3", genre: "Romantic" },
{ id: 36, songName: "Hansani O Meri Hansani",   subtitle: "Javed Ali, Shreya Ghoshal",                       poster: "images/36.jpg", audioSrc: "songs/36.mp3", genre: "Melody" },
{ id: 37, songName: "Hansani Remix",            subtitle: "Javed Ali, Shreya Ghoshal",                       poster: "images/37.jpg", audioSrc: "songs/37.mp3", genre: "Remix" },
{ id: 38, songName: "Har Taraf",                subtitle: "Anu Malik, Shreya Ghoshal, Kunal Ganjawala",      poster: "images/38.jpg", audioSrc: "songs/38.mp3", genre: "Bollywood" },
{ id: 39, songName: "Hasi (Female Version)",    subtitle: "Ami Mishra, Shreya Ghoshal",                      poster: "images/39.jpg", audioSrc: "songs/39.mp3", genre: "Romantic" },
{ id: 40, songName: "Hawaan Mein Woh Aag Hai",  subtitle: "Shreya Ghoshal, KK",                              poster: "images/40.jpg", audioSrc: "songs/40.mp3", genre: "Patriotic" },
{ id: 41, songName: "Heer Raanjhana",           subtitle: "Arijit Singh, Shreya Ghoshal",                    poster: "images/41.jpg", audioSrc: "songs/41.mp3", genre: "Bollywood" },
{ id: 42, songName: "Heeriye",                  subtitle: "Arijit Singh, Shreya Ghoshal, Ritu Raj, Aishwarya", poster: "images/42.jpg", audioSrc: "songs/42.mp3", genre: "Pop" },
{ id: 43, songName: "Hey Puyale",               subtitle: "Arrol Corelli, Shreya Ghoshal, Sathyaprakash",    poster: "images/43.jpg", audioSrc: "songs/43.mp3", genre: "South" },
{ id: 44, songName: "Holi Ke Rang Ma",          subtitle: "Sohail Sen, Shreya Ghoshal, Shaan, Osman Mir",    poster: "images/44.jpg", audioSrc: "songs/44.mp3", genre: "Festival" },
{ id: 45, songName: "Holi Khelein",             subtitle: "Shreya Ghoshal, Anmol Malik",                     poster: "images/45.jpg", audioSrc: "songs/45.mp3", genre: "Festival" },
{ id: 46, songName: "Hoth Rasiley",             subtitle: "Anand Raj Anand, Shankar Mahadevan, Shreya Ghoshal", poster: "images/46.jpg", audioSrc: "songs/46.mp3", genre: "Bollywood" },
{ id: 47, songName: "Hoth Rasiley (Remix Version - 1)", subtitle: "Anand Raj Anand, Shankar Mahadevan, Shreya Ghoshal", poster: "images/47.jpg", audioSrc: "songs/47.mp3", genre: "Remix" },
{ id: 48, songName: "Hum Karke Pyar",           subtitle: "Nikhil, Sonu Nigam, Shreya Ghoshal",              poster: "images/48.jpg", audioSrc: "songs/48.mp3", genre: "Romantic" },
{ id: 49, songName: "Hum To Aise Hain",         subtitle: "Shreya Ghoshal, Sunidhi Chauhan, Swanand Kirkire", poster: "images/49.jpg", audioSrc: "songs/49.mp3", genre: "Classic" },
{ id: 50, songName: "Hum Tumko Nigahon Mein",   subtitle: "Sajid, Wazid, Anu Malik, Udit Narayan, Shreya Ghoshal", poster: "images/50.jpg", audioSrc: "songs/50.mp3", genre: "Bollywood" },
{ id: 51, songName: "Aa Paas Aa",               subtitle: "Shreya Ghoshal",                                 poster: "images/51.jpg", audioSrc: "songs/51.mp3", genre: "Romantic" },
{ id: 52, songName: "Aa Re Aa Re",              subtitle: "Mika Singh, Shreya Ghoshal",                     poster: "images/52.jpg", audioSrc: "songs/52.mp3", genre: "Dance" },
{ id: 53, songName: "Aa Re Aa Re (Remix)",      subtitle: "Mika Singh, Shreya Ghoshal",                     poster: "images/53.jpg", audioSrc: "songs/53.mp3", genre: "Remix" },
{ id: 54, songName: "Aadha Ishq",               subtitle: "Shreya Ghoshal, Salim-Sulaiman, Amitabh Bhattacharya", poster: "images/54.jpg", audioSrc: "songs/54.mp3", genre: "Romantic" },
{ id: 55, songName: "Aahi Re Mahi",             subtitle: "Satish-Ajay, Shreya Ghoshal",                    poster: "images/55.jpg", audioSrc: "songs/55.mp3", genre: "Romantic" },
{ id: 56, songName: "Aahista Aahista",          subtitle: "Vishal-Shekhar, Lucky Ali, Shreya Ghoshal",       poster: "images/56.jpg", audioSrc: "songs/56.mp3", genre: "Romantic" },
{ id: 57, songName: "Aai Jo Teri Yaad",         subtitle: "Anu Malik, M. M. Keeravani, Shreya Ghoshal",      poster: "images/57.jpg", audioSrc: "songs/57.mp3", genre: "Emotional" },
{ id: 58, songName: "Aaj Dil Gustak Hai",       subtitle: "A.R. Rahman, Sukhwinder Singh, Shreya Ghoshal",   poster: "images/58.jpg", audioSrc: "songs/58.mp3", genre: "Classic" },
{ id: 59, songName: "Aankhein Tumhari",         subtitle: "Daboo Malik, Sonu Nigam, Shreya Ghoshal",         poster: "images/59.jpg", audioSrc: "songs/59.mp3", genre: "Bollywood" },
{ id: 60, songName: "Aankhon Mein Neendein",    subtitle: "Shankar-Ehsaan-Loy, Rahat Fateh Ali Khan, Shreya Ghoshal", poster: "images/60.jpg", audioSrc: "songs/60.mp3", genre: "Romantic" },
{ id: 61, songName: "Aao Jannat Mein",          subtitle: "Kumar Sanu, Sonu Nigam, Udit Narayan",            poster: "images/61.jpg", audioSrc: "songs/61.mp3", genre: "Classic" },
{ id: 62, songName: "Aashiq Surrender Hua",     subtitle: "Amaal Mallik, Shreya Ghoshal",                   poster: "images/62.jpg", audioSrc: "songs/62.mp3", genre: "Romantic" },
{ id: 63, songName: "Aashiyan",                 subtitle: "Pritam, Shreya Ghoshal, Nikhil Paul George",      poster: "images/63.jpg", audioSrc: "songs/63.mp3", genre: "Feel Good" },
{ id: 64, songName: "Aashiyan (Remix)",         subtitle: "Shreya Ghoshal, Vijay Prakash, Amit Chatterjee", poster: "images/64.jpg", audioSrc: "songs/64.mp3", genre: "Remix" },
{ id: 65, songName: "Aasman Jhuk Gaya",         subtitle: "Shaan, Shreya Ghoshal",                          poster: "images/65.jpg", audioSrc: "songs/65.mp3", genre: "Romantic" },
{ id: 66, songName: "Aayi Jo Teri Yaad (Female)", subtitle: "Anu Malik, Shreya Ghoshal",                    poster: "images/66.jpg", audioSrc: "songs/66.mp3", genre: "Emotional" },
{ id: 67, songName: "Ab Humse Akele Raha Jaaye Na", subtitle: "Sonu Nigam, Shreya Ghoshal",                 poster: "images/67.jpg", audioSrc: "songs/67.mp3", genre: "Sad" },
{ id: 68, songName: "Ab Toh Forever",           subtitle: "Shreya Ghoshal, KK, Vishal Dadlani",             poster: "images/68.jpg", audioSrc: "songs/68.mp3", genre: "Romantic" },
{ id: 69, songName: "Abhi Abhi (Duet)",         subtitle: "Arko, KK, Shreya Ghoshal",                       poster: "images/69.jpg", audioSrc: "songs/69.mp3", genre: "Romantic" },
{ id: 70, songName: "Accha Lagta Hai",          subtitle: "Shankar-Ehsaan-Loy, Mohit Chauhan, Shreya Ghoshal", poster: "images/70.jpg", audioSrc: "songs/70.mp3", genre: "Romantic" },
{ id: 71, songName: "Ajnabi",                   subtitle: "Krsna Solo, Mohit Chauhan, Shreya Ghoshal",      poster: "images/71.jpg", audioSrc: "songs/71.mp3", genre: "Sad" },
{ id: 72, songName: "Ajab Leher",               subtitle: "Shreya Ghoshal",                                 poster: "images/72.jpg", audioSrc: "songs/72.mp3", genre: "Romantic" },
{ id: 73, songName: "Ami Je Tomar",                      subtitle: "Shreya Ghoshal, Arijit Singh",                            poster: "images/73.jpg", audioSrc: "songs/73.mp3", genre: "Horror/Romantic" },
{ id: 74, songName: "Ami Je Tomar 3",                   subtitle: "Shreya Ghoshal",                                           poster: "images/74.jpg", audioSrc: "songs/74.mp3", genre: "Horror" },
{ id: 75, songName: "Ami Je Tomar Kiaras Scare",        subtitle: "Arijit Singh, Shreya Ghoshal",                             poster: "images/75.jpg", audioSrc: "songs/75.mp3", genre: "Horror" },
{ id: 76, songName: "Anderlu Mandarlu",                 subtitle: "Anu Malik, Sonu Nigam, Sunidhi Chauhan, Shreya Ghoshal",   poster: "images/76.jpg", audioSrc: "songs/76.mp3", genre: "South" },
{ id: 77, songName: "Anderlu Mandarlu - Remix",         subtitle: "Anu Malik, Sonu Nigam, Sunidhi Chauhan, Shreya Ghoshal",   poster: "images/77.jpg", audioSrc: "songs/77.mp3", genre: "South Remix" },
{ id: 78, songName: "Anney Yaaranney",                 subtitle: "D. Imman, Shreya Ghoshal, Yugabharathi",                   poster: "images/78.jpg", audioSrc: "songs/78.mp3", genre: "Tamil" },
{ id: 79, songName: "Anney Yaaranney (Reprise)",       subtitle: "D. Imman, Shreya Ghoshal, Yugabharathi",                   poster: "images/79.jpg", audioSrc: "songs/79.mp3", genre: "Tamil" },
{ id: 80, songName: "Aye Meri Zindagi (Female)",       subtitle: "Anu Malik, Shreya Ghoshal",                                 poster: "images/80.jpg", audioSrc: "songs/80.mp3", genre: "Emotional" },
{ id: 81, songName: "Ayegge Nindiya Ankheionke Ghar",  subtitle: "Kartik Shah, Shreya Ghoshal, KK",                           poster: "images/81.jpg", audioSrc: "songs/81.mp3", genre: "Lullaby" },
{ id: 82, songName: "Baarish Ke Aane Se",              subtitle: "Shreya Ghoshal, Tony Kakkar, Prince Dubey",                 poster: "images/82.jpg", audioSrc: "songs/82.mp3", genre: "Romantic" },
{ id: 83, songName: "Baatein Hawa",                    subtitle: "Ilaiyaraaja, Shreya Ghoshal, Amitabh Bachchan",            poster: "images/83.jpg", audioSrc: "songs/83.mp3", genre: "Classic" },
{ id: 84, songName: "Baby Chiki Chiki",                subtitle: "Shreya Ghoshal",                                           poster: "images/84.jpg", audioSrc: "songs/84.mp3", genre: "Peppy" },
{ id: 85, songName: "Badey Dilwala",                   subtitle: "Sukhwinder Singh, Shreya Ghoshal",                         poster: "images/85.jpg", audioSrc: "songs/85.mp3", genre: "Dance" },
{ id: 86, songName: "Badey Dilwala (Remix)",           subtitle: "Vishal-Shekhar, Sukhwinder Singh, Shreya Ghoshal",         poster: "images/86.jpg", audioSrc: "songs/86.mp3", genre: "Remix" },
{ id: 87, songName: "Bahara",                          subtitle: "Vishal-Shekhar, Shreya Ghoshal, Sona Mohapatra",           poster: "images/87.jpg", audioSrc: "songs/87.mp3", genre: "Romantic" },
{ id: 88, songName: "Bairi Piya",                      subtitle: "Udit Narayan, Shreya Ghoshal",                             poster: "images/88.jpg", audioSrc: "songs/88.mp3", genre: "Classical" },
{ id: 89, songName: "Bairiyaa",                        subtitle: "Atif Aslam, Shreya Ghoshal",                               poster: "images/89.jpg", audioSrc: "songs/89.mp3", genre: "Romantic" },
{ id: 90, songName: "Baki Main Bhool Gayi",            subtitle: "Pritam, Shreya Ghoshal",                                   poster: "images/90.jpg", audioSrc: "songs/90.mp3", genre: "Emotional" },
{ id: 91, songName: "Balma",                           subtitle: "Himesh Reshammiya, Shriram, Shreya Ghoshal",               poster: "images/91.jpg", audioSrc: "songs/91.mp3", genre: "Item Song" },
{ id: 92, songName: "Balma (Remixed By Teenu Arora)", subtitle: "Himesh Reshammiya, Shriram, Shreya Ghoshal",               poster: "images/92.jpg", audioSrc: "songs/92.mp3", genre: "Remix" },
{ id: 93, songName: "Barhaan Dil (Female Version)",    subtitle: "Shaarang Dev Pandit, Ustad Shujaat Hussain Khan, Shreya Ghoshal", poster: "images/93.jpg", audioSrc: "songs/93.mp3", genre: "Sufi" },
{ id: 94, songName: "Barsaat Aa Gayi",      subtitle: "Javed-Mohsin, Shreya Ghoshal, Stebin Ben",          poster: "images/94.jpg", audioSrc: "songs/94.mp3", genre: "Romantic" },
{ id: 95, songName: "Barso Re - Guru",      subtitle: "A.R. Rahman, Shreya Ghoshal, Udhai Mazumdar",       poster: "images/95.jpg", audioSrc: "songs/95.mp3", genre: "Rain Song" },
{ id: 96, songName: "Bas Tu Hi",            subtitle: "Gaurav Dagaonkar, Javed Ali, Shreya Ghoshal",       poster: "images/96.jpg", audioSrc: "songs/96.mp3", genre: "Romantic" },
{ id: 97, songName: "Bazaar E Ishq",        subtitle: "Himesh Reshammiya, Shreya Ghoshal",                 poster: "images/97.jpg", audioSrc: "songs/97.mp3", genre: "Sufi" },
{ id: 98, songName: "Besos",                subtitle: "Shreya Ghoshal, Rajat Nagpal, Freebot",             poster: "images/98.jpg", audioSrc: "songs/98.mp3", genre: "International" },
{ id: 99, songName: "Chaar Kadam",          subtitle: "Shantanu Moitra, Shaan, Shreya Ghoshal",            poster: "images/99.jpg", audioSrc: "songs/99.mp3", genre: "Bollywood" },
{ id: 100, songName: "Raanjhan",            subtitle: "Parampara Tandon, Sachet-Parampara",              poster: "images/100.jpg", audioSrc: "songs/100.mp3", genre: "Romantic" },
{ id: 101, songName: "Jaane Tu",            subtitle: "A. R. Rahman, Arijit Singh, Irshad Kamil",        poster: "images/101.jpg", audioSrc: "songs/101.mp3", genre: "Romantic" },
{ id: 102, songName: "Akhiyan Gulaab",      subtitle: "Mitraz",                                          poster: "images/102.jpg", audioSrc: "songs/102.mp3", genre: "Indie Pop" },
{ id: 103, songName: "Sahiba",              subtitle: "Jasleen Royal",                                   poster: "images/103.jpg", audioSrc: "songs/103.mp3", genre: "Soulful" },
{ id: 104, songName: "Uyi Amma",            subtitle: "Aaman D, Rasha Thadani, Amit Trivedi",            poster: "images/104.jpg", audioSrc: "songs/104.mp3", genre: "Devotional Fusion" },
{ id: 105, songName: "Aaj Ki Raat",         subtitle: "Sachin-Jigar, Madhubanti, Divya Kumar",           poster: "images/105.jpg", audioSrc: "songs/105.mp3", genre: "Dance" },
{ id: 106, songName: "Ramjhol Bole Gi",     subtitle: "Masoom Sharma, Sheenam Katholic",                 poster: "images/106.jpg", audioSrc: "songs/106.mp3", genre: "Haryanvi Folk" },
{ id: 107, songName: "Hua Main",            subtitle: "Arijit Singh, Sandeep V, Raghav",                 poster: "images/107.jpg", audioSrc: "songs/107.mp3", genre: "Romantic" },
{ id: 108, songName: "Hass Hass",           subtitle: "Diljit Dosanjh, Sia",                             poster: "images/108.jpg", audioSrc: "songs/108.mp3", genre: "Pop" },
{ id: 109, songName: "Tu Hai Kahan",        subtitle: "AUR",                                             poster: "images/109.jpg", audioSrc: "songs/109.mp3", genre: "Lo-fi/Indie" },
{ id: 110, songName: "Tu Hain Toh",         subtitle: "Hunny Bunny, Janhvi Kapoor, Rajkummar Rao",       poster: "images/110.jpg", audioSrc: "songs/110.mp3", genre: "Romantic" },
{ id: 111, songName: "Amber",               subtitle: "Music Night",                                     poster: "images/111.jpg", audioSrc: "songs/111.mp3", genre: "Arabic Instrumental" },
{ id: 112, songName: "Pehle Bhi Main",      subtitle: "Arijit Singh, Tripti Dimri, Vishal Mishra",       poster: "images/112.jpg", audioSrc: "songs/112.mp3", genre: "Romantic" },
{ id: 113, songName: "Sorry Bol (Touch Kiya)", subtitle: "Sunny Deol, Urvashi Rautela",                  poster: "images/113.jpg", audioSrc: "songs/113.mp3", genre: "Party" },
{ id: 114, songName: "Zinda Banda",         subtitle: "Anirudh Ravichander, Shah Rukh Khan",             poster: "images/114.jpg", audioSrc: "songs/114.mp3", genre: "High Energy" },
{ id: 115, songName: "Payal",               subtitle: "Yo Yo Honey Singh, Nora Fatehi, Paradox",         poster: "images/115.jpg", audioSrc: "songs/115.mp3", genre: "Hip-Hop/Party" },
{ id: 116, songName: "Settagalla",          subtitle: "Mika Singh, Arjun Janya, Dhruva Sarja",           poster: "images/116.jpg", audioSrc: "songs/116.mp3", genre: "Kannada Action" },
{ id: 117, songName: "Chaleya",             subtitle: "Shah Rukh Khan, Arijit Singh, Shilpa Rao",        poster: "images/117.jpg", audioSrc: "songs/117.mp3", genre: "Romantic" },
{ id: 118, songName: "Satranga",            subtitle: "Arijit Singh, Shreyas P, Sandeep V",              poster: "images/118.jpg", audioSrc: "songs/118.mp3", genre: "Emotional" },
{ id: 119, songName: "Sajni",               subtitle: "Arijit Singh, Ram Sampath",                       poster: "images/119.jpg", audioSrc: "songs/119.mp3", genre: "Romantic/Folk" },
{ id: 120, songName: "Dekkha Tenu",         subtitle: "Arijit Singh, Mohammad Faiz",                     poster: "images/120.jpg", audioSrc: "songs/120.mp3", genre: "Bollywood Love" },
{ id: 121, songName: "JAJA",                       subtitle: "Music Night",                                               poster: "images/121.jpg", audioSrc: "songs/121.mp3", genre: "Pop" },
{ id: 122, songName: "Soni Soni",                 subtitle: "Rohit Saraf, Pashmina, Darshan Raval, Rochak, Gurpreet Saini", poster: "images/122.jpg", audioSrc: "songs/122.mp3", genre: "Pop" },
{ id: 123, songName: "Good Bad Ugly",            subtitle: "Ajith, Anirudh, GV Prakash, Adhik Ravichandran",             poster: "images/123.jpg", audioSrc: "songs/123.mp3", genre: "Pop" },
{ id: 124, songName: "Naina",                    subtitle: "Diljit Dosanjh, Ft. Badshah",                                poster: "images/124.jpg", audioSrc: "songs/124.mp3", genre: "Party" },
{ id: 125, songName: "Tum Se",                   subtitle: "Shahid Kapoor, Kriti, Sachin-Jigar, Raghav Chaitanya, Varun Jain, Indraneel", poster: "images/125.jpg", audioSrc: "songs/125.mp3", genre: "Pop" },
{ id: 126, songName: "Tu Hai",                   subtitle: "Darshan Raval, Neha Sharma, Prakriti Giri, Naushad Khan",    poster: "images/126.jpg", audioSrc: "songs/126.mp3", genre: "Romantic" },
{ id: 127, songName: "Agar Ho Tum",              subtitle: "Rajkummar Rao, Janhvi Kapoor, Tanishk B, Jubin N., Kausar M.",poster: "images/127.jpg", audioSrc: "songs/127.mp3", genre: "Romantic" },
{ id: 128, songName: "Mirage",                   subtitle: "Desert Beats",                                               poster: "images/128.jpg", audioSrc: "songs/128.mp3", genre: "Instrumental" },
{ id: 129, songName: "ISHQ",                     subtitle: "Amir Ameer, Faheem Abdullah, Rauhan Malik, Samreen Kaur, Mir Tafazul", poster: "images/129.jpg", audioSrc: "songs/129.mp3", genre: "Pop" },
{ id: 130, songName: "Ve Kamleya",               subtitle: "Ranveer, Alia, Pritam, Amitabh, Arijit, Shreya",              poster: "images/130.jpg", audioSrc: "songs/130.mp3", genre: "Romantic" },
{ id: 131, songName: "Tu Kya Jaane",             subtitle: "Diljit Dosanjh, Imtiaz Ali, A.R. Rahman, Irshad, Yashika, Parineeti", poster: "images/131.jpg", audioSrc: "songs/131.mp3", genre: "Soulful" },
{ id: 132, songName: "Teri Baaton Mein Aisa Uljha Jiya", subtitle: "Shahid Kapoor, Kriti Sanon, Raghav, Tanishk, Asees", poster: "images/132.jpg", audioSrc: "songs/132.mp3", genre: "Bollywood" },
{ id: 133, songName: "O Maahi",                  subtitle: "Shah Rukh Khan, Taapsee Pannu, Pritam, Arijit Singh, Irshad Kamil", poster: "images/133.jpg", audioSrc: "songs/133.mp3", genre: "Romantic" },
{ id: 134, songName: "Yimmy Yimmy",              subtitle: "Shreya Ghoshal, Jacqueline Fernandez, Tayc",                 poster: "images/134.jpg", audioSrc: "songs/134.mp3", genre: "Party" },
{ id: 135, songName: "What Jhumka?",             subtitle: "Ranveer, Alia, Pritam, Amitabh, Arijit, Jonita",             poster: "images/135.jpg", audioSrc: "songs/135.mp3", genre: "Bollywood" },
{ id: 136, songName: "Saanware",                 subtitle: "Akhil Sachdeva, Abhishek Kumar, Mannara Chopra, Anshul Garg", poster: "images/136.jpg", audioSrc: "songs/136.mp3", genre: "Romantic" },
{ id: 137, songName: "SADQAY",                   subtitle: "AASHIR WAJAHAT, NAYEL, NEHAAL NASEEM",                       poster: "images/137.jpg", audioSrc: "songs/137.mp3", genre: "Indie" },
{ id: 138, songName: "Dil Se Dil Tak",           subtitle: "Varun, Janhvi, Akashdeep, Laqshay, Kausar, Suvarna, Sajid N., Nitesh", poster: "images/138.jpg", audioSrc: "songs/138.mp3", genre: "Romantic" },
{ id: 139, songName: "Dil Haareya",              subtitle: "Arijit Singh, Tanya Maniktala, Danesh Razvi, Vivian Richard", poster: "images/139.jpg", audioSrc: "songs/139.mp3", genre: "Romantic" },
{ id: 140, songName: "MANJHA",                   subtitle: "Aayush Sharma, Saiee M Manjrekar, Vishal Mishra, Riyaz Aly, Anshul Garg", poster: "images/140.jpg", audioSrc: "songs/140.mp3", genre: "Emotional" },
{ id: 141, songName: "Dil Jhoom",                subtitle: "Arijit Singh, Sunny Deol, Utkarsh Sharma, Simrat K, Mithoon, Sayeed Quadri", poster: "images/141.jpg", audioSrc: "songs/141.mp3", genre: "Romantic" },
{ id: 142, songName: "Saari Duniya Jalaa Denge",      subtitle: "Ranbir Kapoor, B Praak, Jaani, Bhushan K",            poster: "images/142.jpg", audioSrc: "songs/142.mp3", genre: "Intense" },
{ id: 143, songName: "LEGACY (Freestyle Beat)",       subtitle: "Metti Beatz",                                        poster: "images/143.jpg", audioSrc: "songs/143.mp3", genre: "Instrumental" },
{ id: 144, songName: "Choli Ke Peeche",               subtitle: "Kareena Kapoor, Ila Arun, Alka Yagnik, Akshay, IP",  poster: "images/144.jpg", audioSrc: "songs/144.mp3", genre: "Dance" },
{ id: 145, songName: "Ishq Mitaye",                   subtitle: "Diljit Dosanjh, A.R. Rahman, Mohit, Parineeti",       poster: "images/145.jpg", audioSrc: "songs/145.mp3", genre: "Romantic" },
{ id: 146, songName: "Malang Sajna",                  subtitle: "Sachet Tandon, Parampara Tandon, Bhushan Kumar",     poster: "images/146.jpg", audioSrc: "songs/146.mp3", genre: "Romantic" },
{ id: 147, songName: "Pyaar Hota Kayi Baar Hai",      subtitle: "Ranbir, Shraddha, Pritam, Arijit, Amitabh",           poster: "images/147.jpg", audioSrc: "songs/147.mp3", genre: "Bollywood" },
{ id: 148, songName: "Janiye",                        subtitle: "Vishal Mishra, Rashmeet Kaur",                       poster: "images/148.jpg", audioSrc: "songs/148.mp3", genre: "Romantic" },
{ id: 149, songName: "Tere Vaaste",                   subtitle: "Vicky Kaushal, Sara Ali Khan, Sachin-Jigar, Amitabh",poster: "images/149.jpg", audioSrc: "songs/149.mp3", genre: "Romantic" },
{ id: 150, songName: "Tum Kya Mile",                  subtitle: "Ranveer, Alia, Pritam, Arijit, Shreya",               poster: "images/150.jpg", audioSrc: "songs/150.mp3", genre: "Bollywood" },
{ id: 151, songName: "Tere Pyaar Mein",               subtitle: "Ranbir, Shraddha, Pritam, Arijit, Nikhita, Amitabh",  poster: "images/151.jpg", audioSrc: "songs/151.mp3", genre: "Romantic" },
{ id: 152, songName: "Phir Aur Kya Chahiye",          subtitle: "Vicky, Sara, Arijit, Sachin-Jigar, Amitabh",          poster: "images/152.jpg", audioSrc: "songs/152.mp3", genre: "Romantic" },
{ id: 153, songName: "Tumhe Kitna Pyaar Karte",       subtitle: "Varun, Janhvi, Mithoon, Arijit, Manoj, Sajid N.",     poster: "images/153.jpg", audioSrc: "songs/153.mp3", genre: "Emotional" },
{ id: 154, songName: "Agar Tum Saath Ho",             subtitle: "Ranbir Kapoor, Deepika Padukone",                    poster: "images/154.jpg", audioSrc: "songs/154.mp3", genre: "Emotional" },
{ id: 155, songName: "ARJAN VAILLY",                  subtitle: "Ranbir Kapoor, Sandeep Vanga, Bhupinder B., Manan B.",poster: "images/155.jpg", audioSrc: "songs/155.mp3", genre: "Action" },
{ id: 156, songName: "Heeriye",                       subtitle: "Jasleen Royal, Arijit Singh, Dulquer Salmaan",       poster: "images/156.jpg", audioSrc: "songs/156.mp3", genre: "Romantic" },
{ id: 157, songName: "Naiyo Lagda",                   subtitle: "Salman Khan, Pooja Hegde, Himesh R, Kamaal K, Palak M",poster: "images/157.jpg", audioSrc: "songs/157.mp3", genre: "Romantic" },
{ id: 158, songName: "Maan Meri Jaan (Afterlife)",    subtitle: "King, Nick Jonas",                                   poster: "images/158.jpg", audioSrc: "songs/158.mp3", genre: "Pop" },
{ id: 159, songName: "O Bedardeya",                   subtitle: "Ranbir, Shraddha, Pritam, Arijit Singh, Amitabh B",  poster: "images/159.jpg", audioSrc: "songs/159.mp3", genre: "Emotional" },
{ id: 160, songName: "Spain (Extended Version)",      subtitle: "Jassa Dhillon, thiarajxtt, VIBIN",                   poster: "images/160.jpg", audioSrc: "songs/160.mp3", genre: "Lo-fi" },
{ id: 161, songName: "LEO - Naa Ready",               subtitle: "Thalapathy Vijay, Lokesh Kanagaraj, Anirudh",        poster: "images/161.jpg", audioSrc: "songs/161.mp3", genre: "Tamil" },
{ id: 162, songName: "Saami Saami",                   subtitle: "Allu Arjun, Rashmika Mandanna, Sunidhi C, DSP",      poster: "images/162.jpg", audioSrc: "songs/162.mp3", genre: "South" },
{ id: 163, songName: "Kesariya",                      subtitle: "Ranbir Kapoor, Alia Bhatt, Arijit Singh, Amitabh B", poster: "images/163.jpg", audioSrc: "songs/163.mp3", genre: "Romantic" },
{ id: 164, songName: "SATRANGA",                    subtitle: "Ranbir Kapoor, Rashmika, Arijit Singh, Sandeep V",           poster: "images/164.jpg", audioSrc: "songs/164.mp3", genre: "Romantic" },
{ id: 165, songName: "Yentamma",                    subtitle: "Salman Khan, Ram Charan, Venkatesh, Raftaar",                poster: "images/165.jpg", audioSrc: "songs/165.mp3", genre: "Dance" },
{ id: 166, songName: "Besharam Rang",               subtitle: "Shah Rukh Khan, Deepika Padukone, Vishal-Sheykhar",          poster: "images/166.jpg", audioSrc: "songs/166.mp3", genre: "Bollywood" },
{ id: 167, songName: "Arabic Kuthu",                subtitle: "Thalapathy Vijay, Pooja Hegde, Anirudh",                     poster: "images/167.jpg", audioSrc: "songs/167.mp3", genre: "South" },
{ id: 168, songName: "Jai Shree Ram",               subtitle: "Akshay Kumar, Jacqueline F, Vikram M, Shekhar A",            poster: "images/168.jpg", audioSrc: "songs/168.mp3", genre: "Devotional" },
{ id: 169, songName: "Chola Chola",                 subtitle: "Vikram, A.R. Rahman, Sathya Prakash",                        poster: "images/169.jpg", audioSrc: "songs/169.mp3", genre: "Tamil" },
{ id: 170, songName: "THAA",                        subtitle: "Varinder Brar",                                              poster: "images/170.jpg", audioSrc: "songs/170.mp3", genre: "Punjabi" },
{ id: 171, songName: "Ratchasa Maamaney",           subtitle: "A.R. Rahman, Karthi, Trisha, Shreya Ghoshal",                poster: "images/171.jpg", audioSrc: "songs/171.mp3", genre: "Tamil" },
{ id: 172, songName: "Raataan Lambiyan",            subtitle: "Sidharth, Kiara, Tanishk B., Jubin Nautiyal, Asees",         poster: "images/172.jpg", audioSrc: "songs/172.mp3", genre: "Romantic" },
{ id: 173, songName: "Pasoori",                     subtitle: "Ali Sethi, Shae Gill",                                       poster: "images/173.jpg", audioSrc: "songs/173.mp3", genre: "Folk Fusion" },
{ id: 174, songName: "Tere Pyaar Mein",             subtitle: "Ranbir, Shraddha, Pritam, Arijit, Nikhita, Amitabh",         poster: "images/174.jpg", audioSrc: "songs/174.mp3", genre: "Romantic" },
{ id: 175, songName: "Manike",                      subtitle: "Nora Fatehi, Sidharth M, Jubin, Surya R, Rashmi Virag",      poster: "images/175.jpg", audioSrc: "songs/175.mp3", genre: "Bollywood" },
{ id: 176, songName: "Kaathuvaakula Rendu Kaadhal", subtitle: "Vijay Sethupathi, Anirudh, Vignesh Shivan",                  poster: "images/176.jpg", audioSrc: "songs/176.mp3", genre: "South" },
{ id: 177, songName: "Bhool Bhulaiyaa 2 (Title Track)", subtitle: "Kartik A., Tabu, Pritam, Tanishk, Neeraj, Anees B",       poster: "images/177.jpg", audioSrc: "songs/177.mp3", genre: "Bollywood" },
{ id: 178, songName: "Lafda",                       subtitle: "R Nait, KD DESI ROCK, Prerna, Ansumrit, Mix Singh",          poster: "images/178.jpg", audioSrc: "songs/178.mp3", genre: "Punjabi" },
{ id: 179, songName: "No Love",                     subtitle: "Shubh",                                                      poster: "images/179.jpg", audioSrc: "songs/179.mp3", genre: "Hip-Hop" },
{ id: 180, songName: "Galliyan Returns",            subtitle: "John, Disha, Arjun, Tara, Ankit Tiwari, Manoj M, Mohit S",   poster: "images/180.jpg", audioSrc: "songs/180.mp3", genre: "Romantic" },
{ id: 181, songName: "Chaand Baaliyan",             subtitle: "Aditya A.",                                                  poster: "images/181.jpg", audioSrc: "songs/181.mp3", genre: "Indie" },
{ id: 182, songName: "Pathala Pathala",             subtitle: "Kamal Haasan, Anirudh Ravichander",                         poster: "images/182.jpg", audioSrc: "songs/182.mp3", genre: "South" },
{ id: 183, songName: "The Last Ride",               subtitle: "Sidhu Moose Wala, Wazir Patar",                             poster: "images/183.jpg", audioSrc: "songs/183.mp3", genre: "Punjabi" },
{ id: 184, songName: "Pathala Pathala (Lyrical)",   subtitle: "Kamal Haasan, Vijay Sethupathi, Anirudh",                   poster: "images/184.jpg", audioSrc: "songs/184.mp3", genre: "South" },
  { id: 185, songName: "Tu Aake Dekhle", subtitle: "King", poster: "images/185.jpg", audioSrc: "songs/185.mp3", genre: "Hip Hop" },
  { id: 186, songName: "We Rollin", subtitle: "SHUBH", poster: "images/186.jpg", audioSrc: "songs/186.mp3", genre: "Punjabi Rap" },
  { id: 187, songName: "LEVELS", subtitle: "Sidhu Moose Wala ft Sunny Malton", poster: "images/187.jpg", audioSrc: "songs/187.mp3", genre: "Punjabi" },
  { id: 188, songName: "Maiyya Mainu", subtitle: "Shahid Kapoor, Mrunal, Sachet-Parampara", poster: "images/188.jpg", audioSrc: "songs/188.mp3", genre: "Romantic" },
  { id: 189, songName: "Arabic Kuthu (Lyric Video)", subtitle: "Thalapathy Vijay, Nelson, Anirudh", poster: "images/189.jpg", audioSrc: "songs/189.mp3", genre: "Dance" },
  { id: 190, songName: "Srivalli (Hindi)", subtitle: "Allu Arjun, Rashmika Mandanna, Javed Ali", poster: "images/190.jpg", audioSrc: "songs/190.mp3", genre: "Romantic" },
  { id: 191, songName: "Ranjha", subtitle: "Shershaah, B Praak, Jasleen Royal", poster: "images/191.jpg", audioSrc: "songs/191.mp3", genre: "Romantic" },
  { id: 192, songName: "Excuses", subtitle: "AP Dhillon, Gurinder Gill", poster: "images/192.jpg", audioSrc: "songs/192.mp3", genre: "Lo-fi" },
  { id: 193, songName: "Illegal Weapon 2.0", subtitle: "Varun D, Shraddha K, Jasmine, Garry", poster: "images/193.jpg", audioSrc: "songs/193.mp3", genre: "Dance" },
  { id: 194, songName: "Saiyaan Ji", subtitle: "Yo Yo Honey Singh, Neha Kakkar", poster: "images/194.jpg", audioSrc: "songs/194.mp3", genre: "Party" },
  { id: 195, songName: "Gehraiyaan Title Track", subtitle: "Deepika, Siddhant, OAFF, Savera", poster: "images/195.jpg", audioSrc: "songs/195.mp3", genre: "Indie" },
  { id: 196, songName: "Vaathi Coming", subtitle: "Thalapathy Vijay, Anirudh", poster: "images/196.jpg", audioSrc: "songs/196.mp3", genre: "Tamil Dance" },
  { id: 197, songName: "Nayan", subtitle: "Dhvani B, Jubin N", poster: "images/197.jpg", audioSrc: "songs/197.mp3", genre: "Romantic" },
  { id: 198, songName: "Doobey", subtitle: "Deepika Padukone, OAFF, Savera", poster: "images/198.jpg", audioSrc: "songs/198.mp3", genre: "Electronic" },
  { id: 199, songName: "Mehendi Wale Haath", subtitle: "Guru Randhawa, Sanjana", poster: "images/199.jpg", audioSrc: "songs/199.mp3", genre: "Romantic" },
  { id: 200, songName: "Titliaan", subtitle: "Harrdy Sandhu, Afsana Khan", poster: "images/200.jpg", audioSrc: "songs/200.mp3", genre: "Sad" },
  { id: 201, songName: "Naach Meri Rani", subtitle: "Guru Randhawa, Nora Fatehi", poster: "images/201.jpg", audioSrc: "songs/201.mp3", genre: "Pop" },
  { id: 202, songName: "Waalian", subtitle: "Harnoor", poster: "images/202.jpg", audioSrc: "songs/202.mp3", genre: "Punjabi Love" },
  { id: 203, songName: "Don - Jalabulajangu", subtitle: "Sivakarthikeyan, Anirudh", poster: "images/203.jpg", audioSrc: "songs/203.mp3", genre: "Tamil" },
  { id: 204, songName: "Feelings", subtitle: "Sumit Goswami", poster: "images/204.jpg", audioSrc: "songs/204.mp3", genre: "Haryanvi" },
  { id: 205, songName: "Tujhko Mirchi Lagi", subtitle: "Varun Dhawan, Sara Ali Khan", poster: "images/205.jpg", audioSrc: "songs/205.mp3", genre: "Bollywood Classic" },
  { id: 206, songName: "Tum Hi Aana (Lyrical)", subtitle: "Jubin Nautiyal, Payal Dev", poster: "images/206.jpg", audioSrc: "songs/206.mp3", genre: "Romantic" },
  { id: 207, songName: "Shaitan Ka Saala", subtitle: "Akshay Kumar, Vishal Dadlani", poster: "images/207.jpg", audioSrc: "songs/207.mp3", genre: "Dance" },
  { id: 208, songName: "RINGTONE", subtitle: "Jannat Zubair, Siddharth Nigam", poster: "images/208.jpg", audioSrc: "songs/208.mp3", genre: "Desi Pop" },
  { id: 209, songName: "GOA BEACH", subtitle: "Neha Kakkar, Tony Kakkar", poster: "images/209.jpg", audioSrc: "songs/209.mp3", genre: "Party" },
  { id: 210, songName: "Lehanga", subtitle: "Jass Manak", poster: "images/210.jpg", audioSrc: "songs/210.mp3", genre: "Punjabi" },
  { id: 211, songName: "Proud To Be Desi", subtitle: "Khan Bhaini, Fateh", poster: "images/211.jpg", audioSrc: "songs/211.mp3", genre: "Punjabi" },
  { id: 212, songName: "Ramulo Ramula", subtitle: "Allu Arjun, Pooja Hegde", poster: "images/212.jpg", audioSrc: "songs/212.mp3", genre: "Telugu Dance" },
  { id: 213, songName: "8 Parche", subtitle: "Baani Sandhu, Gur Sidhu", poster: "images/213.jpg", audioSrc: "songs/213.mp3", genre: "Punjabi" },
  { id: 214, songName: "FILHALL", subtitle: "Akshay Kumar, Nupur, B Praak", poster: "images/214.jpg", audioSrc: "songs/214.mp3", genre: "Romantic" },
  { id: 215, songName: "Neeli Neeli Aakasam", subtitle: "Sid Sriram", poster: "images/215.jpg", audioSrc: "songs/215.mp3", genre: "Telugu" },
  { id: 216, songName: "Muqabla", subtitle: "Prabhudeva, Varun D, Tanishk B", poster: "images/216.jpg", audioSrc: "songs/216.mp3", genre: "Remix Dance" },
  { id: 217, songName: "Bhula Dunga", subtitle: "Darshan Raval, Shehnaaz Gill", poster: "images/217.jpg", audioSrc: "songs/217.mp3", genre: "Love" },
  { id: 218, songName: "Mere Angne Mein", subtitle: "Jacqueline F, Asim Riaz", poster: "images/218.jpg", audioSrc: "songs/218.mp3", genre: "Remix" },
  { id: 219, songName: "Do You Love Me", subtitle: "Disha Patani, Tiger S, Shraddha K", poster: "images/219.jpg", audioSrc: "songs/219.mp3", genre: "EDM" }
];

const DEBUG = true;
// SCROLLING FOR OTHER SECTIONS
let popu_left = document.getElementById('popu_left');
let popu_right = document.getElementById('popu_right');
let pop_song = document.getElementsByClassName('pop_song')[0];

popu_right.onclick = function() {
  pop_song.scrollBy({ left: 250, behavior: "smooth" });
};

popu_left.onclick = function() {
  pop_song.scrollBy({ left: -250, behavior: "smooth" });
};
let art_left = document.getElementById('art_left');
let art_right = document.getElementById('art_right');
let items = document.getElementsByClassName('items')[0];

art_left.onclick = function() {
  items.scrollBy({ left: -200, behavior: "smooth" });
};
art_right.onclick = function() {
  items.scrollBy({ left: 200, behavior: "smooth" });
};
let radio_left = document.getElementById('radio_left');
let radio_right = document.getElementById('radio_right');
let radio = document.getElementsByClassName('radio')[0];

radio_left.onclick = function() {
  radio.scrollBy({ left: -250, behavior: "smooth" });
};
radio_right.onclick = function() {
  radio.scrollBy({ left: 250, behavior: "smooth" });
};

/* ---------- 2.  INITIALISE PLAYLIST CARDS ---------------------- */
Array.from(document.getElementsByClassName('songItem')).forEach((el, i) => {
  if (!songs[i]) return;
  el.querySelector('img').src = songs[i].poster;
  el.querySelector('h5').innerHTML = `
    ${songs[i].songName}<br><div class="subtitle">${songs[i].subtitle}</div>
  `;
});

/* ---------- 3.  DOM REFERENCES --------------------------------- */
const audioPlayer       = document.getElementById('audio');
const masterPlay        = document.getElementById('masterPlay');
const wave              = document.getElementById('wave');
const titleEl           = document.getElementById('title');
const poster_masterPlay = document.getElementById('poster_master_play');
const downloadLink      = document.getElementById('download_music');

/* progress & volume controls */
const seekInput = document.getElementById('seek');
const bar2      = document.getElementById('bar2');
const dot       = document.getElementById('dot');
const startEl   = document.getElementById('start');
const endEl     = document.getElementById('end');
const volInput  = document.getElementById('vol');
const volBar    = document.querySelector('.volumebar');
const volDot    = document.getElementById('vol_dot');
const volIcon   = document.getElementById('vol_down');

/* nav buttons */
const backBtn    = document.getElementById('back');
const nextBtn    = document.getElementById('next');
const shuffleBtn = document.getElementsByClassName('shuffle')[0];

/* ---------- 4.  STATE ------------------------------------------ */
let index = 0;   // 1‑based (matches songs[].id)

/* ---------- 5.  SMALL HELPERS ---------------------------------- */
const setAllBgTransparent = () =>
  Array.from(document.getElementsByClassName('songItem'))
       .forEach(el => el.style.background = 'rgba(16,1,1,0)');

const setAllIconsToPlay = () =>
  Array.from(document.getElementsByClassName('playListPlay'))
       .forEach(el => el.classList.replace('bi-pause-circle-fill','bi-play-circle-fill'));

/* ---------- 6.  LOG PLAY TO PHP -------------------------------- */
function logPlay(songId, genre) {
  console.log("[logPlay] CALLED for", songId, genre); // ✅ debug log
  fetch('log_stats.php', {
    method:      'POST',
    credentials: 'same-origin',
    headers:     { 'Content-Type':'application/x-www-form-urlencoded' },
    body:        new URLSearchParams({ song_id: songId, genre })
  })
  .then(r => r.text())
  .then(t => { if (DEBUG) console.log('[logPlay] ←', t); })
  .catch(err => console.error('[logPlay] ERR', err));
}


/* ---------- 7.  MASTER PLAY / PAUSE ---------------------------- */
masterPlay.onclick = () => {
  if (audioPlayer.paused || audioPlayer.currentTime <= 0) {
    audioPlayer.play();
    wave.classList.add('active1');
    masterPlay.classList.replace('bi-play-circle-fill','bi-pause-circle-fill');
  } else {
    audioPlayer.pause();
    wave.classList.remove('active1');
    masterPlay.classList.replace('bi-pause-circle-fill','bi-play-circle-fill');
  }
};

/* ---------- 8.  PLAYLIST CLICK HANDLERS ------------------------ */
Array.from(document.getElementsByClassName('playListPlay')).forEach(btn => {
  btn.onclick = e => {
    index = +e.target.id;                 // id attribute == song index (1‑based)
    const s = songs.find(s => s.id === index);
    startSong(index);
  };
});

/* ---------- 9.  CORE PLAYER ROUTINE ---------------------------- */
function startSong(i) {
  const s = songs.find(song => song.id === i);
  if (!s) return;

  index = i; // ✅ maintain global index state
  audioPlayer.src             = s.audioSrc;
  poster_masterPlay.src       = s.poster;
  titleEl.textContent         = s.songName;
  downloadLink.href           = s.audioSrc;
  downloadLink.setAttribute('download', s.songName);

  audioPlayer.play();
  wave.classList.add('active1');
  masterPlay.classList.replace('bi-play-circle-fill','bi-pause-circle-fill');

  setAllBgTransparent();
  setAllIconsToPlay();

  const row  = document.getElementsByClassName('songItem')[i-1];
  const icon = document.getElementsByClassName('playListPlay')[i-1];
  if (row)  row.style.background = 'rgba(16,1,1,.1)';
  if (icon) icon.classList.replace('bi-play-circle-fill','bi-pause-circle-fill');

  logPlay(s.id, s.genre || 'Unknown'); //  log it
  updateRecentlyPlayedUI(true);            // refresh panel if open
}

/* ---------- 10.  NEXT / BACK / SHUFFLE ------------------------- */
backBtn.onclick = () => {
  index = (index <= 1 ? songs.length : index - 1);
  startSong(index);
};
nextBtn.onclick = () => {
  index = (index >= songs.length ? 1 : index + 1);
  startSong(index);
};

shuffleBtn.dataset.mode = 'next';
shuffleBtn.onclick = () => {
  if (shuffleBtn.classList.contains('bi-music-note-beamed')) {
    shuffleBtn.classList.replace('bi-music-note-beamed','bi-arrow-repeat');
    shuffleBtn.title = 'Repeat';
    shuffleBtn.dataset.mode = 'repeat';
  } else if (shuffleBtn.classList.contains('bi-arrow-repeat')) {
    shuffleBtn.classList.replace('bi-arrow-repeat','bi-shuffle');
    shuffleBtn.title = 'Shuffle';
    shuffleBtn.dataset.mode = 'random';
  } else {
    shuffleBtn.classList.replace('bi-shuffle','bi-music-note-beamed');
    shuffleBtn.title = 'Next';
    shuffleBtn.dataset.mode = 'next';
  }
};

audioPlayer.addEventListener('ended', () => {
  const mode = shuffleBtn.dataset.mode;
  if      (mode === 'repeat') startSong(index);
  else if (mode === 'random') index = Math.floor(Math.random()*songs.length)+1, startSong(index);
  else                         startSong((index >= songs.length ? 1 : index + 1));
});

/* ---------- 11.  PROGRESS BAR & VOLUME ------------------------- */
audioPlayer.addEventListener('timeupdate', () => {
  const { currentTime: d, duration: t } = audioPlayer;
  if (isNaN(t)) return;

  const mm = n => n < 10 ? '0'+n : n;
  endEl.textContent   = `${mm(Math.floor(t/60))}:${mm(Math.floor(t%60))}`;
  startEl.textContent = `${mm(Math.floor(d/60))}:${mm(Math.floor(d%60))}`;

  const pct = (d/t)*100;
  seekInput.value = pct;
  bar2.style.width = pct + '%';
  dot.style.left   = pct + '%';
});
seekInput.oninput = e => {
  if (!audioPlayer.duration) return;
  audioPlayer.currentTime = (e.target.value/100) * audioPlayer.duration;
};

volInput.oninput = e => {
  const v = e.target.value;
  audioPlayer.volume = v/100;
  volBar.style.width  = v + '%';
  volDot.style.left   = v + '%';
  volIcon.className   = (v==0)?'bi bi-volume-off-fill'
                       : (v>50)?'bi bi-volume-up-fill'
                               :'bi bi-volume-down-fill';
};
// Recently update without refresh
function updateRecentlyPlayedUI(force = false) {
  const panel = document.getElementById("recentlyPlayedPanel");
  if (force || !panel.classList.contains("hidden")) {
    showRecentlyPlayedPanel();
  }
}

// SEARCH FUNCTIONALITY
let search_result = document.querySelector('.search_result');
let input = document.querySelector('.search input[type="text"]');

// Build hidden search results (all songs in a card list)
function buildSearchResults() {
  search_result.innerHTML = "";
  songs.forEach(song => {
    const { id, subtitle, songName, poster, audioSrc } = song;
    let card = document.createElement('a');
    card.classList.add('card');
    card.href = "#" + id;
    card.innerHTML = `
      <img src="${poster}" alt="Song Poster">
      <div class="content">
        <div class="song-title">${songName}</div>
        <div class="subtitle">${subtitle}</div>
      </div>
    `;

      // Clicking on a search result
  card.addEventListener('click', (event) => {
  event.preventDefault();
  startSong(id);
  search_result.style.display = 'none';
});


    search_result.appendChild(card);
  });
}

buildSearchResults();
// Recently update without refresh
function updateRecentlyPlayedUI() {
  const panel = document.getElementById("recentlyPlayedPanel");
  if (!panel.classList.contains("hidden")) {
    showRecentlyPlayedPanel(); // reload the panel if it’s open
  }
}



// Filter search results as user types
input.addEventListener('keyup', () => {
  let query = input.value.toUpperCase().trim();
  if (query.length === 0) {
    search_result.style.display = "none";
    return;
  } else {
    search_result.style.display = "block";
  }
  let items = search_result.getElementsByClassName('card');
  for (let i = 0; i < items.length; i++) {
    let contentDiv = items[i].querySelector('.content');
    let textValue = contentDiv.textContent || contentDiv.innerText;
    if (textValue.toUpperCase().indexOf(query) > -1) {
      items[i].style.display = 'flex';
    } else {
      items[i].style.display = 'none';
    }
  }
});

// Universal close
function closeAnyModal() {
  document.getElementById("statsPanel").classList.add("hidden");
  document.getElementById("recentlyPlayedPanel").classList.add("hidden");
  document.getElementById("modalBackdrop").classList.remove("active");
}

// Escape key listener
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAnyModal();
  }
});

/* ----------  Modal helpers  ---------- */
function showBackdrop()   { document.getElementById('modalBackdrop').classList.add('active'); }
function hideBackdrop()   { document.getElementById('modalBackdrop').classList.remove('active'); }
function closeAnyModal()  { hideStatsPanel(); hideRecentlyPlayedPanel(); }

/* Esc‑key closes whatever is open */
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAnyModal(); });

/* Click outside closes */
document.getElementById('modalBackdrop').addEventListener('click', closeAnyModal);

/* ----------  Listening Stats  ---------- */
function showStatsPanel() {
  closeAnyModal();                        // auto‑close Recently Played if open
  const panel     = document.getElementById('statsPanel');
  const loading   = document.getElementById('statsLoading');
  const statsData = document.getElementById('statsData');
  const songList  = document.getElementById('songStatsList');
  const genreList = document.getElementById('genreStatsList');
  const total     = document.getElementById('totalSessions');

  panel.classList.remove('hidden');
  showBackdrop();

  loading.style.display = 'block';
  statsData.style.display = 'none';

  fetch('get_stats.php')
    .then(r => r.json())
    .then(data => {
      loading.style.display = 'none';
      statsData.style.display = 'block';
      songList.innerHTML  = '';
      genreList.innerHTML = '';
      total.textContent   = `🕒 ${data.total} songs played`;

      data.songs.forEach(s => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${s.name}</strong> by <em>${s.artist}</em> — ${s.plays} plays`;
        songList.appendChild(li);
      });

      data.genres.forEach(g => {
        const li = document.createElement('li');
        li.innerHTML = `<span style="color:#2e86de;">${g.genre}</span> — ${g.count} plays`;
        genreList.appendChild(li);
      });
    })
    .catch(() => { loading.textContent = '❌ Failed to load stats'; });
}
function playSongById(songId) {
  const index = songs.findIndex(s => s.id === songId);
  if (index !== -1) {
    currentIndex = index;
    startSongAt(index);
  }
}
function hideStatsPanel() {
  document.getElementById('statsPanel').classList.add('hidden');
  hideBackdrop();
}

/* ----------  Recently Played  ---------- */
function showRecentlyPlayedPanel() {
  closeAnyModal();

  const panel   = document.getElementById("recentlyPlayedPanel");
  const loading = document.getElementById("recentLoading");
  const list    = document.getElementById("recentList");

  panel.classList.remove("hidden");
  document.getElementById("modalBackdrop").classList.add("active");

  loading.style.display = "block";
  list.style.display    = "none";

  fetch("get_recently_played.php")
    .then(r => r.json())
    .then(data => {
      loading.style.display = "none";
      list.style.display    = "block";
      list.innerHTML        = "";

      if (!data.length) {
        list.innerHTML = "<li>No recent plays found.</li>";
        return;
      }

      data.forEach(song => {
        const li = document.createElement("li");
        li.classList.add("recent-item");
        li.innerHTML = `
          <button class="recent-play-btn" title="Play">▶️</button>
          <div class="recent-meta">
            <strong>${song.name}</strong><br>
            <small>${song.genre} • ${timeAgo(song.played_at)}</small>
          </div>
        `;
        // hook up play-button to your player
        li.querySelector(".recent-play-btn")
          .addEventListener("click", () => startSong(song.id));
        list.appendChild(li);
      });
    })
    .catch(() => {
      loading.textContent = "❌ Failed to load recent songs";
    });
}


function hideRecentlyPlayedPanel() {
  document.getElementById('recentlyPlayedPanel').classList.add('hidden');
  hideBackdrop();
}

/* ----------  Time‑ago utility  ---------- */
function timeAgo(dateStr) {
  const now = new Date(), d = new Date(dateStr);
  const sec = Math.floor((now - d) / 1000);
  if (sec < 60)   return `${sec} sec ago`;
  if (sec < 3600) return `${Math.floor(sec/60)} min ago`;
  if (sec < 86400) return `${Math.floor(sec/3600)} hr ago`;
  const opts = {hour:'2-digit',minute:'2-digit',hour12:true};
  return now.toDateString() === d.toDateString()
       ? `Today ${d.toLocaleTimeString([],opts)}`
       : `${d.toLocaleDateString()} ${d.toLocaleTimeString([],opts)}`;
}
// Grab your single audio element once
const audioEl = document.getElementById("audio");

// Utility to swap in a new src and play
function playBySrc(src) {
  audioEl.src = src;    // e.g. "songs/31.mp3"
  audioEl.load();       // reset playback state
  audioEl.play();       // start
}

function showRecommendations() {
  const panel   = document.getElementById("recommendationsPanel");
  const loading = document.getElementById("recommendLoading");
  const list    = document.getElementById("recommendList");

  panel.classList.remove("hidden");
  document.getElementById("modalBackdrop").classList.add("active");

  loading.style.display = "block";
  list.style.display    = "none";
  list.innerHTML        = "";

  fetch("get_recommendations.php")
    .then(res => res.json())
    .then(data => {
      loading.style.display = "none";
      list.style.display    = "block";

      if (data.error) {
        list.innerHTML = `<li class="recommend-item">❌ ${data.error}</li>`;
        return;
      }

      const recIds = data.recommendations || [];
      if (recIds.length === 0) {
        list.innerHTML = `<li class="recommend-item">No recommendations found.</li>`;
        return;
      }

      recIds.forEach((id, index) => {
        const song = songs.find(s => s.id === id);
        if (!song) return;

        const li = document.createElement("li");
        li.classList.add("recommend-item");
        li.innerHTML = `
          <span class="recommend-text">
            ${index + 1}. ${song.songName} — <small>${song.subtitle}</small>
          </span>
          <button class="recommend-play-btn" title="Play">
            <i class="bi bi-play-fill"></i>
          </button>
        `;

        li.querySelector("button").addEventListener("click", () => {
         startSong(song.id);
        });


        list.appendChild(li);
      });
    })
    .catch(() => {
      loading.textContent = "❌ Failed to load recommendations.";
    });
} 
// Also wire your “close” logic as before…
document.getElementById("closePopup").addEventListener("click", hideRecommendations);
document.addEventListener("keydown", e => { if (e.key === "Escape") hideRecommendations(); });


function hideRecommendations() {
  document.getElementById("recommendationsPanel").classList.add("hidden");
  document.getElementById("modalBackdrop").classList.remove("active");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideRecommendations();
});

document.querySelectorAll("nav ul li").forEach(item => {
  if (item.id !== "recommendBtn") {
    item.addEventListener("click", hideRecommendations);
  }
});
function playSongFromRecommendation(fullTitle) {
  // fullTitle format: "Tum Hi Ho by Arijit Singh"
  const parts = fullTitle.split(" by ");
  if (parts.length !== 2) {
    alert("Unrecognized song format: " + fullTitle);
    return;
  }

  const title = parts[0].trim().toLowerCase();
  const artist = parts[1].trim().toLowerCase();

  // Match from songs[] array
  const match = songs.find(s => 
    s.songName.trim().toLowerCase() === title &&
    s.subtitle.trim().toLowerCase() === artist
  );

  if (match) {
    startSong(match.id); // <-- make sure this is your song-playing function
  } else {
    alert("🎵 Song not found in playlist:\n" + fullTitle);
  }
}

// grab once
const artistPopup = document.getElementById("artistPopup");
const backdrop    = document.getElementById("modalBackdrop");
const listEl      = document.getElementById("artistSongsList");
const headingEl   = document.getElementById("artistName");


// close handlers  
document.getElementById("closePopup").addEventListener("click", () => {
  artistPopup.classList.add("hidden");
  backdrop.classList.add("hidden");
});
backdrop.addEventListener("click", () => {
  artistPopup.classList.add("hidden");
  backdrop.classList.add("hidden");
});

const closeBtn = document.getElementById("closePopup");

// Play helper


// Close popup handler
function closeArtist() {
  artistPopup.classList.add("hidden");
  backdrop.classList.remove("active");
  document.body.classList.remove("no-scroll");
}

// ESC key to close
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeArtist();
});

// Click on backdrop to close
backdrop.addEventListener("click", closeArtist);

// X button click to close
closeBtn.addEventListener("click", closeArtist);

// Artist tile click opens popup
document.querySelectorAll(".pop_artist .items li").forEach(tile => {
  tile.addEventListener("click", () => {
    const name = tile.querySelector("h6").innerText.trim();
    headingEl.innerText = name + " Songs";
    listEl.innerHTML = "";

    const matched = songs.filter(s => s.subtitle.includes(name));
    if (matched.length === 0) {
      listEl.innerHTML = `<li class="recommend-item">
        <span class="recommend-text">No songs found.</span>
      </li>`;
    } else {
      matched.forEach((song, idx) => {
        const li = document.createElement("li");
        li.className = "recommend-item";
        li.innerHTML = `
          <span class="recommend-text">
            ${idx + 1}. ${song.songName} — ${song.subtitle}
          </span>
          <button class="recommend-play-btn">
            <i class="bi bi-play-fill"></i>
          </button>
        `;

        li.querySelector("button").addEventListener("click", () => {
          const index = songs.findIndex(s => s.id === song.id);
          if (index !== -1) {
            currentIndex = index;         // global tracker
            startSongAt(index);           // same as your original startSong logic
          }
        });

        listEl.appendChild(li);
      });
    }

    artistPopup.classList.remove("hidden");
    backdrop.classList.add("active");
    document.body.classList.add("no-scroll");
  });
});

document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("artistPopup").classList.add("hidden");
});



function toggleDropdown() {
  const dropdown = document.getElementById("dropdownBox");
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

document.addEventListener("click", function (e) {
  const userArea = document.querySelector(".user-dropdown");
  const dropdown = document.getElementById("dropdownBox");
  if (!userArea.contains(e.target)) {
    dropdown.style.display = "none";
  }
});
function startSongAt(index) {
  const s = songs[index];
  if (!s) return;

  audioPlayer.src = s.audioSrc;
  poster_masterPlay.src = s.poster;
  titleEl.textContent = s.songName;
  downloadLink.href = s.audioSrc;
  downloadLink.setAttribute('download', s.songName);

  audioPlayer.play();
  wave.classList.add('active1');
  masterPlay.classList.replace('bi-play-circle-fill', 'bi-pause-circle-fill');

  setAllBgTransparent();
  setAllIconsToPlay();

  const row  = document.getElementsByClassName('songItem')[index];
  const icon = document.getElementsByClassName('playListPlay')[index];
  if (row)  row.style.background = 'rgba(16,1,1,.1)';
  if (icon) icon.classList.replace('bi-play-circle-fill','bi-pause-circle-fill');

  logPlay(s.id, s.genre || 'Unknown');
  updateRecentlyPlayedUI(true);
}
