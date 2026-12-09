// All words on the page live here. Edit freely.
// Each report line: before + [phrase] + after. The phrase is the clickable part.
// When its note opens, the phrase is crossed out unless the line says strike: false,
// and the narrator's rewrite is written in next to it.
// Page numbers in the comments refer to Men on the Moon (1999).

var CONTENT = {
  lines: [
    { // p. 80
      before: "Subject is an Indian male, ",
      phrase: "former military",
      rewrite: "a Marine",
      after: ".",
      note: "He was a Marine. A bar in Winslow threw him out while he still had the uniform on. I was twelve, and I thought a uniform meant you belonged ~~everywhere~~ anywhere. He found out it didn't."
    },
    { // p. 80
      before: "Subjects had been ",
      phrase: "consuming alcohol",
      rewrite: "drinking, yes",
      after: ".",
      note: "They had been drinking. I won't pretend they weren't. But back then it was against the law for an Indian even to buy it, so the drink was already a crime before anybody did anything."
    },
    { // p. 80
      before: "Subject has a ",
      phrase: "prior arrest",
      rewrite: "Baca's own prisoner",
      after: " by this officer.",
      note: "Baca was the one who put him in jail. Felipe got beaten in there. Nobody wrote ~~that~~ a report about that one."
    },
    { // p. 80
      before: "Officer ",
      phrase: "advised subjects to leave town",
      rewrite: "ran them off for nothing",
      after: ".",
      note: "They were only looking at the movie posters. Baca called him \"Indio\" and told them to get out of town. ~~For~~ For nothing. Keep that word in mind. It is not the last thing Baca called him."
    },
    { // pp. 79-84
      before: "Subject showed ",
      phrase: "hostility toward the officer",
      rewrite: "hated him, and said so",
      after: ".",
      note: "He said he hated Mexicans. All of them, even though he once had a Mexican friend. I think about that friend a lot. He called Baca the same names people call us. I ~~understood~~ want to say I understood. I didn't."
    },
    { // p. 82
      before: "Subjects ",
      phrase: "forced the patrol car off the road",
      rewrite: "true",
      strike: false, // the narrator agrees with this line, so it is not crossed out
      after: ".",
      note: "That part is true. And then they went back, so Felipe could throw a bottle at him. I can't make that one sound like anything but what it was."
    },
    { // p. 83
      before: "Officer ",
      phrase: "pursued subjects onto the reservation",
      rewrite: "was led there",
      after: ".",
      note: "They slowed down on purpose so he would see which road they took. He didn't chase them home. ~~They~~ Felipe brought him."
    },
    { // p. 84
      before: "Subjects ",
      phrase: "lay in wait with a rifle",
      rewrite: "waited. Felipe meant it",
      after: ".",
      note: "Antonio asked if they were only going to scare him. Felipe said no, he was going to shoot him. He couldn't tell me why. ~~Maybe~~ I have been trying to answer that for him ever since."
    },
    { // pp. 85-86
      before: "Officer ",
      phrase: "sustained multiple gunshot wounds",
      word: "compadre", // written large across the page when this note opens
      rewrite: "was killed",
      after: ".",
      note: "Baca held up his hand and called him \"compadre.\" In town it was Indio. On the road, at the end, it was compadre. They kept shooting. I have never ~~known~~ been able to decide if he meant it, or if it was just the last word he had."
    },
    { // p. 79
      before: "Witness statements: ",
      phrase: "none on file",
      rewrite: "one. See statement",
      after: ".",
      note: "I wasn't there. I was twelve, and he told me. I only have his side. So I wrote it down. ~~It's not~~ It isn't proof. It's what I have."
    }
  ],

  // The witness statement the narrator fills in by hand once every note is open.
  // ~~words~~ show as crossed out. Each item in body is one paragraph.
  statement: {
    "name": "~~[name]~~ the boy he told",
    "relation": "Friend. I was twelve.",
    "present": "No.",
    "date": "Years later",
    "body": [
      "Felipe told me all of it, so this is his side, and I know that.",
      "He was a Marine and they threw him out of a bar anyway. Baca had locked him up before, and he got beaten in there. Baca ran them out of town for looking at movie posters.",
      "Then Felipe ran him off the road, threw a bottle at him, led him onto the reservation, and shot him, and kept shooting after Baca called him compadre.",
      "Both halves are true. The report only ~~wanted~~ kept the second one. I am putting the first one in the file ~~too~~ next to it.",
    "Baca called him Indio in town and compadre on the road. One word put him outside. The other tried to bring him in, and it came too late. I don't know which one Baca meant. I think Felipe couldn't ~~hear~~ believe the second one after the first."
    ],
    "sign": "his friend"
  },

  // Appears across the CLOSED stamp once every note is open. (p. 86)
  finalLine: "My parents told me to forget it. I still pray for him.",

  // Longer explanation at the end of the Outside page, before the sources.
  about: {
    title: "About this file",
    paragraphs: [
      "This file starts with a form because a form is how a state remembers people. It has boxes for a name, a place, and a charge. It has no box for why. Every typed line in the report is accurate in the narrow way reports are accurate. Felipe was former military. He had been drinking. He did lie in wait with a rifle. Each line is true, and each one leaves out the part that would make you ask a question.",
      "The handwriting belongs to the narrator of Ortiz's story, who heard all of this from Felipe when he was twelve. He is not a neutral witness, and he says so: he only has Felipe's side. That is why his notes cut both ways. Some fill in what the report left out: the uniform that didn't get him served, the jail where he was beaten, the movie posters he was run off for looking at. Others refuse to soften what Felipe did: the bottle, the road he led Baca down, the shooting that kept going. You have to open every note to close the file, because the story only makes sense with both halves in it.",
      "The center of the story is one word. A report can record that an officer sustained multiple gunshot wounds. It cannot record that he held up his hand and called the man shooting him \"compadre,\" a word for chosen family, after calling that same man \"Indio\" in town. That is why the word is written over the form instead of inside it. It is the one thing in the story the state has no place for.",
      "Stories like Felipe's usually get told one of two ways: as a crime, or as a tragedy that explains the crime away. Both are easier than the truth. The harder version is that Felipe was wronged and also chose to kill. Baca was cruel, and at the end he was also human. Both men lived under laws neither of them wrote, in a place where the state decided who could vote, who could buy a drink, and whose account went into the record.",
      "The narrator's parents told him to forget it. He didn't. The witness statement he fills in is a small answer to a file that says there were no witnesses: a version of the story kept by the people it happened to. Keeping it, both halves of it, is the only kind of justice this file can offer."
    ]
  },

  outside: {
    title: "Outside this file",
    paragraphs: [
      "Compadre is the word for family you choose: a godfather, a co-father, a man you would trust with your children. Baca reached for it at the very end, with his hand up. In town he had called the same man \"Indio.\" The whole story lives in the distance between those two words.",
      "Felipe and Baca did not make that distance by themselves. Baca enforced a state's law, and Felipe lived under it. Native men came home from the Second World War to Arizona and New Mexico, states that would not let them vote until two veterans, Frank Harrison and Miguel Trujillo of Isleta Pueblo, won in court in 1948. Until 1953, federal law banned selling liquor to Indians anywhere in the country. A system like that does not need the people under it to hate each other. It only needs them not to see each other as compadres. It put a Mexican American officer between Native men and the law, and left the two of them to settle on a reservation road what neither of them made.",
      "None of that excuses what Felipe did, and the narrator never says it does. The question Ortiz leaves is not only who was guilty. It is who gets to write the file, and who gets to call whom family."
    ],
    sources: [
      "Ortiz, Simon J. \"The Killing of a State Cop.\" <i>Men on the Moon: Collected Short Stories</i>, U of Arizona P, 1999, pp. 79-86.",
      "\"Pueblo People Win the Right to Vote, 1948.\" <i>New Mexico History</i>, newmexicohistory.org/?p=1326.",
      "\"The War after the War: The American Indian Fight for the Vote after WWII.\" <i>The Text Message</i>, National Archives, 12 Nov. 2019, text-message.blogs.archives.gov/2019/11/12/the-war-after-the-war-the-american-indian-fight-for-the-vote-after-wwii.",
      "An Act to Eliminate Certain Discriminatory Legislation against Indians in the United States. Public Law 83-277, 15 Aug. 1953."
    ]
  }
};
