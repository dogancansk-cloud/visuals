// English text laid over vakalar.js (same order; null keeps the original).
window.CASES_EN = {
bugun: {
  ad: 'Last Message', donem: 'Today', tarih: 'Saturday, 14 November 2026', yer: 'Vaniköy, the Bosphorus', kapak: 'A cracked phone, a ringing bell.',
  giris: ['Gallery owner Selin Arman has been found dead in the study of her waterfront mansion in Vaniköy.', 'No forced entry. She let the killer in herself. Her cracked phone is on the desk.', 'Four people were in touch with her that evening. One of them is lying.'],
  suphe: [
    { kim: 'Brother', not: 'Owns half the mansion. Wants to sell.' }, { kim: 'Gallery partner', not: 'He runs the sales.' },
    { kim: 'Assistant', not: 'Handles everything in the house.' }, { kim: 'Ex-husband', not: 'Stopped by that evening.' }],
  delil: [
    { ad: 'Notebook', sayfa: [{ ad: 'Notebook', b: [['el', ['To do', '– Tell Kerem: the mansion is not for sale. Final word.', '– Get the doorbell fixed, it’s dead.', '– Monday: take the report to the prosecutor.', '– New phone code: the year the bridge opened. Don’t forget!']]] }] },
    { ad: 'Selin’s phone', kilit: { yazi: 'The phone is locked. Four digits.', ipucu: 'The bridge in the window opened in the fiftieth year of the Turkish Republic, founded in 1923.' }, sayfa: [
      { tur: 'Chat', b: [['chat', [['ben', '21.38', 'I’m not selling the mansion, Kerem.'], ['o', '21.40', 'I want my share. This isn’t over.'], ['o', '21.41', 'I’m at dinner in Karaköy. We’ll talk when I’m back.'], ['o', '23.26', 'Bill’s here, leaving now. If you’re up, let’s talk.', 1]]]] },
      { tur: 'Chat', b: [['chat', [['ben', '19.10', 'The expert’s report came, Emre.'], ['o', '19.12', 'Don’t write about this on the phone.'], ['ben', '19.13', 'I’m going to the prosecutor on Monday. I wanted you to know.'], ['o', '19.30', 'I have a fever, I’m home in Moda. I’ll come tomorrow and we’ll talk calmly.'], ['o', '21.50', 'Took my pills, going to bed.']]]] },
      { tur: 'Chat', b: [['chat', [['o', '21.02', 'I’m off, Selin. The doorbell’s still broken, I told the repairman.'], ['o', '21.47', 'Home now, good night.'], ['ben', '22.31', 'Turns out the bell works, it just rang. Did you forget your card?'], ['o', '22.50', 'It’s not me, I’m at home. Who is it?', 1]]]] },
      { tur: 'Chat', b: [['chat', [['o', '20.05', 'I left my car key on your desk. I’m taking a cab to the bus station, keep it for me.'], ['ben', '20.06', 'Pick it up when you’re back. Safe trip.'], ['o', '22.04', 'The bus has left. Don’t be angry with me any more.']]]] },
      { ad: 'Smart door', tur: 'App', b: [['kayit', [['19.58', 'Murat left'], ['21.01', 'Card: Ece, exit'], ['22.30', 'Doorbell'], ['22.31', 'Door opened from inside'], ['23.04', 'Door opened from inside, someone left'], ['23.38', 'Card: Kerem, entry']]], ['not', 'Rain ruined the camera picture. Three people have door cards: Selin, Ece, Kerem.']] },
      { ad: 'Accounts', tur: 'E-mail', b: [['belge', 'Gallery cards', ['Dear Selin, the November statement is ready. The cards are unchanged:', '•••• 4481   Selin Arman', '•••• 4482   Emre Soylu', '•••• 4490   Ece Tan (office costs only)']]] },
      { ad: 'Expert’s report', tur: 'Photo', b: [['belge', 'Painting examination', ['The painting was sold as dated 1880.', 'Titanium white was found in the paint. It was not produced before the 1910s.', 'Conclusion: the painting is a fake.', 'Signature on the bill of sale: Emre Soylu.']]] }] },
    { ad: 'Car key', sayfa: [{ ad: 'Car key', b: [['p', 'The tag says “Murat”. The car is parked in the mansion’s garden.'], ['not', 'Engine cold. The rain began at 21.00 and the ground under the car is bone dry.']] }] },
    { ad: 'Wet receipt', sayfa: [{ ad: 'Wet receipt', b: [['fis', 'SEA TAXI', [['Date', '14.11.2026'], ['Departed', 'Kadıköy, 22.02'], ['Arrived', 'Vaniköy, 22.27'], ['Passengers', '1'], ['Paid', 'Card •••• 4482']]], ['not', 'Found under the rug, still wet.']] }] },
    { ad: 'Police file', sayfa: [
      { ad: 'Incident report', b: [['p', 'Selin Arman, 44. Struck on the head with a heavy object.'], ['p', 'Her brother Kerem found her at 23.40. The doctor puts the death between 22.30 and 23.15.']] },
      { ad: 'Statements', b: [['ifade', [['Kerem Arman', 'I was at dinner in Karaköy. I got home at 23.38 and found her.', 'The restaurant bill was printed at 23.24. Four others were at the table.'], ['Emre Soylu', 'I was ill. I never left my flat in Moda all evening.', 'Lives alone, nobody can confirm it.'], ['Ece Tan', 'I left at nine. I have a door card, I don’t need to ring.', 'Her sister says she was at home.'], ['Murat Keskin', 'I took the 22.00 bus to Ankara.', 'The bus company confirmed him: seat 14.']]]] }] }
  ],
  soru: [
    { s: 'How did the killer get in?', o: ['With a door card', 'Rang the bell and Selin opened', 'Through the window'], a: 'At 22.30 there is no card entry, only the bell. Selin opened the door to someone she knew.' },
    { s: 'Who would not have needed to ring?', o: ['Emre and Murat', 'Ece and Murat', 'Ece and Kerem'], a: 'Both have door cards. Kerem’s restaurant bill was also printed at 23.24.' },
    { s: 'When was the murder committed?', o: null, a: 'Selin wrote a message at 22.31. At 23.04 someone walked out of the door.' }],
  ipucu: ['Look at the to-do list in the notebook. The phone code is hidden there.', 'Whoever rang the bell came from somewhere. The wet receipt says where.', 'Search Selin’s e-mail for the last four digits of the card on the receipt.'],
  yananMetin: 'That night someone got into Selin’s cloud account. The photo of the expert’s report was deleted.',
  yetmez: 'His lawyer asked, “And what does this prove?” You had no answer. He walked free.',
  son: {
    temiz: ['Emre saw the receipt and went quiet.', 'He had sold the fake painting. When Selin wrote that she was going to the prosecutor, he said he was ill, then took a sea taxi at 22.02. She opened the door because she knew him.', 'He paid with the gallery’s card. The receipt slipped from his wet pocket onto the rug.'],
    golge: ['This time Emre could not get away. But the wrong person spent a night in a cell, and the papers printed the name.', 'Emre had sold the fake painting. He came from Moda by sea taxi to keep Selin from the prosecutor. The card gave him away.'],
    kacti: ['On the first morning flight a passenger with a single bag took the window seat.', 'The case was never closed. Nobody answered Selin’s last message.'] }
},
otuz: {
  ad: 'Dead Hour', donem: '1936', tarih: 'Friday, 13 November 1936', yer: 'Vaniköy, the Bosphorus', kapak: 'The watch has stopped. But when?',
  giris: ['Shipowner Nazmi Karaca has been found dead at his desk in his waterfront mansion.', 'His pocket watch stopped at 22.10. Only one person was in the house then: his clerk.', 'Everyone wants to close the file. You don’t.'],
  suphe: [
    { kim: 'Wife', not: 'His second wife. She inherits.' }, { kim: 'Nephew', not: 'Has debts and no job.' },
    { kim: 'Clerk', not: 'Fourteen years at his side.' }, { kim: 'Family doctor', not: 'First to arrive when the news broke.' }],
  delil: [
    { ad: 'Pocket watch', sayfa: [{ ad: 'Pocket watch', b: [['p', 'Silver. The glass is broken, stopped at 22.10.'], ['el', ['To Nazmi from Nermin, 1921']], ['not', 'Engraved inside the lid. The crown is pulled out, the way it is when you set the hands.']] }] },
    { ad: 'Unfinished letter', sayfa: [{ ad: 'Unfinished letter', b: [['el', ['Dear ▇▇▇▇▇▇▇,', 'Today I read Nermin’s death certificate again. Vehbi the chemist has told me everything.', 'For seven years you sat at my table.', 'On Monday morning I am going to the public prosecutor.']], ['not', 'Ink has been spilled over the name. It doesn’t look like an accident.']] }] },
    { ad: 'Ink and blotter', sayfa: [{ ad: 'Ink and blotter', b: [['p', 'There is mirrored writing on the blotting paper. Held to a mirror, it reads:'], ['el', ['Drawer: the year on the watch']]] }] },
    { ad: 'Telephone', sayfa: [{ ad: 'Exchange log', b: [['p', 'This telephone goes through the exchange. The operator handed over that night’s log.'], ['kayit', [['21.25', 'Vaniköy mansion called Dr Ural’s home. No answer.'], ['22.38', 'Vaniköy mansion called the Pera Palace. Mr Nazmi asked for his wife and spoke for three minutes.'], ['23.31', 'Vaniköy mansion called the police. Hatice the maid reported the death.']]]] }] },
    { ad: 'Locked drawer', kilit: { yazi: 'The drawer has a four-digit combination lock.', ipucu: 'The blotter says “the year on the watch”. Look inside the lid of the pocket watch.' }, sayfa: [
      { ad: 'Death certificate', b: [['belge', 'Certificate of death', ['Nermin, wife of the shipowner Nazmi.', '3 March 1929. Cause: heart failure.', 'Examined by: Doctor Behçet.']], ['not', 'Pencilled on the back: “Vehbi kept the prescription. The dose was ten times too high.”']] },
      { ad: 'Dismissal', b: [['belge', 'Regarding the clerk Sabri Tunç', ['300 liras are missing from the safe.', 'He is to be dismissed on the first of December.', 'Nazmi Karaca']]] }] },
    { ad: 'Ferry record', sayfa: [{ ad: 'Ferry record', b: [['kayit', [['22.20', 'Vaniköy to the Bridge. One passenger: the clerk Sabri Tunç.'], ['06.30', 'First ferry of the morning.']]], ['not', 'The pier officer knows Sabri and punched the ticket himself.']] }] },
    { ad: 'Police file', sayfa: [
      { ad: 'Doctor’s report', b: [['belge', 'Report of death', ['Nazmi Karaca, 58. Cause: poison in his coffee.', 'Time of death: 22.10, going by the stopped watch.', 'Report written by: Dr Behçet Ural.']]] },
      { ad: 'Statements', b: [['ifade', [['Leyla Karaca', 'I was at the ball in the Pera Palace.', 'Nobody asked when she left the hotel.'], ['Fikret Karaca', 'I was asleep at home.', 'His doorman never saw him that night.'], ['Sabri Tunç', 'I was at the mansion until 22.15, then I caught the ferry.', 'The only person in the house at 22.10.'], ['Behçet Ural', 'From 21.30 to 22.30 I was at a patient’s bedside in Kandilli. Then I went home.', 'The patient’s family confirms it. He lives five minutes from the mansion.'], ['Hatice, the maid', 'I left his coffee at ten. At 23.30 I went in for the cup and he was dead. The garden door was ajar.', '']]]] },
      { ad: 'Newspaper', b: [['belge', 'The Evening Courier, 14 November', ['BALL AT THE PERA PALACE. At midnight the raffle was drawn by Mrs Leyla Karaca.', 'GAMBLING RAID IN GALATA. Eleven men caught at ten o’clock were held at the station until morning. Among them is the nephew of a well-known shipowner.']]] }] }
  ],
  soru: [
    { s: 'Did Nazmi really die at 22.10?', o: ['Yes, the watch stopped', 'No, he was on the telephone at 22.38', 'We cannot know'], a: 'The crown is pulled out too. Someone turned the hands back and broke the watch.' },
    { s: 'Why can’t Sabri be the killer?', o: ['He was on the 22.20 ferry and Nazmi telephoned after that', 'He has worked there for fourteen years', 'He was seen at the ball'], a: 'The false time hurt him most of all. Someone wanted Sabri to take the blame.' },
    { s: 'Why did Fikret lie?', o: ['He killed his uncle', 'He is protecting Leyla', 'He was caught gambling and is ashamed'], a: 'He was at the Galata station from ten o’clock until morning.' }],
  ipucu: ['Don’t trust a stopped watch too quickly. The telephone log tells another story.', 'The mirrored writing on the blotter gives the drawer code: the year inside the watch lid.', 'Who would want the watch to say 22.10? The one with a solid witness for that time, who also wrote it down as the time of death.'],
  yananMetin: 'A small fire broke out at the station that night. Only the unfinished letter is missing from the file.',
  yetmez: 'The prosecutor glanced at the paper and pushed it back: “I can’t hold anyone with this.” He walked free.',
  son: {
    temiz: ['“22.10,” you said. “You wrote that. But Mr Nazmi was on the telephone at 22.38.”', 'Seven years ago Doctor Behçet had killed Nermin with medicine. When Nazmi found out, he came in through the garden door and poisoned the coffee.', 'He turned the watch back to 22.10, when he had been at a bedside. He wrote the report himself. He forgot the telephone operator.'],
    golge: ['Doctor Behçet kept his gloves on as they handcuffed him. By then an innocent person had lost a job and a good name.', 'He had killed Nermin seven years before. The stopped watch was his trick and the report was in his handwriting.'],
    kacti: ['The Constanța steamer left at eight in the morning. There was an invented name on the passenger list.', 'The watch still says 22.10. The file is in a drawer.'] }
},
osmanli: {
  ad: 'Broken Seal', donem: '1757', tarih: 'Autumn, Hijri year 1171', yer: 'Vaniköy, the Bosphorus', kapak: 'A letter that should have stayed closed.',
  giris: ['Hacı Salih Efendi, a silk merchant, has been found dead beside his divan.', 'The seal on his letter to the judge is broken. His coffee is spilled.', 'The commander of the shore guard has sent you. You have until the morning call to prayer.'],
  suphe: [
    { kim: 'Servant', not: 'He made the coffee.' }, { kim: 'Scribe', not: 'He keeps the account books.' },
    { ad: 'Captain Nuri', kim: 'Ship’s captain', not: 'They shouted at each other that evening.' }, { ad: 'Lady Zehra', kim: 'Niece', not: 'The only heir.' }],
  delil: [
    { ad: 'Letter with broken seal', sayfa: [{ ad: 'Letter with broken seal', b: [['el', ['To the honourable judge,', 'Someone in my house is robbing me. In three months seven hundred kuruş have gone from my chest.', 'Tomorrow I will say the name before you.', 'Salih']], ['not', 'The letter never left the house. Someone broke the red wax and read it.']] }] },
    { ad: 'Reed pen', sayfa: [{ ad: 'Reed pen', b: [['p', 'The tip is cut the opposite way. Calligraphers know: a pen cut like this belongs to a left-handed writer.'], ['not', 'The ink is still wet. Salih Efendi wrote with his right hand.']] }] },
    { ad: 'Inkwell', sayfa: [{ ad: 'Inkwell', b: [['p', 'There is a tulip on the lid and a slip of paper tucked under it:'], ['el', ['The chest opens with the number of my flower.']], ['kayit', [['ا', 'elif = 1'], ['ه', 'he = 5'], ['ل', 'lam = 30']]], ['not', 'In the old script every letter has a number. Tulip, “lale”, is written with four: lam, elif, lam, he.']] }] },
    { ad: 'Spilled coffee', sayfa: [{ ad: 'Spilled coffee', b: [['p', 'The grounds smell bitter. The coffee was poisoned.'], ['not', 'Going by the ash in the hearth, it was made four hours after the evening call to prayer.']] }] },
    { ad: 'Chest under the divan', kilit: { yazi: 'Two number wheels turn on the chest’s lock.', ipucu: 'Add up the letters from the inkwell: lam, elif, lam, he. 30 + 1 + 30 + 5.' }, sayfa: [
      { ad: 'Deed of gift', b: [['belge', 'Deed', ['To my scribe Rıza, for his loyal service, I have given seven hundred kuruş of my own free will.', 'Year 1168.']], ['muhur', 'Salih', '1171']] },
      { ad: 'Seal-cutter’s note', b: [['el', ['Sir,', 'As your old seal had broken, I have cut a new one bearing the year 1171. I handed it to your scribe last Friday.', 'Halil the seal-cutter']]] }] },
    { ad: 'Pier register', sayfa: [{ ad: 'Pier register', b: [['kayit', [['Afternoon', 'Lady Zehra, to Üsküdar.'], ['3 hours after evening prayer', 'Captain Nuri, lantern in hand, to Beşiktaş.'], ['Morning', 'Lady Zehra, back from Üsküdar.']]], ['not', 'In between, no boat left the pier and none came in.']] }] },
    { ad: 'Lantern', sayfa: [{ ad: 'Lantern', b: [['p', 'This is the only lantern in the house. It burned in this room all night.'], ['not', 'Going out at night without a lantern is forbidden. The watchman stopped nobody.']] }] },
    { ad: 'Witness papers', sayfa: [{ ad: 'Statements', b: [['ifade', [['Yusuf', 'I made the coffee and left it in the hall. I didn’t see who carried it in. I can’t read or write.', 'He pressed his finger instead of signing.'], ['Rıza Efendi', 'After evening prayer I went to my room and never touched a pen. The seven hundred kuruş was a gift to me, the deed is in the chest.', 'He was the one who brought up the money.'], ['Captain Nuri', 'I shouted about my freight money, I won’t deny it. Then I took a boat.', 'The boatman confirms it.'], ['Lady Zehra', 'I was in Üsküdar with my aunt. My uncle was a good man. He even used to tease his scribe for writing with his left hand.', 'Her aunt confirms it.']]]] }] }
  ],
  soru: [
    { s: 'Could Yusuf have broken the seal?', o: ['Yes, he made the coffee', 'No, he can’t read; the letter would tell him nothing', 'Yes, he was going to carry the letter'], a: 'Whoever opened the letter read it and took fright. Yusuf signs with a fingerprint.' },
    { s: 'Where was Captain Nuri when the coffee was made?', o: ['Waiting in the hall', 'Beside the chest', 'Long gone by boat'], a: 'The captain left in the third hour. The coffee was made in the fourth.' },
    { s: 'Who was the last to write at this table?', o: ['Salih Efendi', 'Someone left-handed', 'Yusuf'], a: 'The pen is cut for the left hand and its ink is wet. Salih Efendi wrote with his right.' }],
  ipucu: ['The slip under the inkwell explains the chest’s lock. Add up the numbers of the letters.', 'Put the two dates on the deed side by side: the year in the writing and the year in the seal.', 'The paper he offers as proof of innocence can’t have been written in 1168. That seal didn’t exist yet.'],
  yananMetin: 'Once you left the house, the reed pen went into the hearth. Only a pinch of ash remains.',
  yetmez: 'The judge shook his head: “This is not enough to hang a man.” He walked free.',
  son: {
    temiz: ['You held the deed to the light. The writing says 1168, the seal says 1171.', 'Rıza Efendi had stolen seven hundred kuruş in three months. He opened the letter, read it, and poisoned the coffee. Then he sat down and wrote a back-dated deed of gift with his left hand.', 'He had collected the new seal from the cutter himself. He forgot to read the year on it.'],
    golge: ['In the end Rıza Efendi talked. But an innocent person had already spent the night in the dungeon, and the neighbourhood never forgave them.', 'He had dated the forged deed 1168 and stamped it with the new seal of 1171.'],
    kacti: ['At daybreak a boat without a lantern was let go on the current.', 'The deed is still in the chest. Nobody put the two dates side by side.'] }
},
vapur: {
  ad: 'Night Crossing', donem: '1936', tarih: 'Sunday, 6 December 1936', yer: 'Ferry no. 68, the Bosphorus',
  kapak: 'A cold coffee, a half-finished crossword.',
  giris: ['When the evening ferry from Karaköy to Sarıyer pulled in at Emirgan, there was a dead man in the first-class salon.', 'Nedim Koray, a tobacco expert, was sitting over his coffee cup. The salon was sealed.', 'All four of them were aboard that night. One of them says he never set foot in the salon.'],
  suphe: [
    { kim: 'Business partner', not: 'Nedim was about to break the partnership and open the books.' },
    { kim: 'Secretary', not: 'She never got the bonus she was promised.' },
    { kim: 'Steward and conductor', not: 'He had a crate of smuggled tobacco hidden aboard.' },
    { kim: 'Rival merchant', not: 'Nedim was going to report him to the revenue office in the morning.' }
  ],
  delil: [
    { ad: 'Pier receipt', sayfa: [
      { ad: 'Pier receipt', b: [['belge', 'Delivery receipt', ['Arnavutköy pier, 6 December 1936, 20.34.', 'Sender: tobacco depot no. 14.', 'Received by: Nedim Koray.', 'Sample parcel handed through the salon window.']], ['not', 'Note from the porter who delivered it: “The gentleman took a sip of his coffee, set the cup down on the table, then came to the window and signed. A man in an overcoat was sitting in the seat opposite him.”']] }
    ] },
    { ad: 'Medicine bottle and letter', sayfa: [
      { ad: 'Medicine bottle and letter', b: [['p', 'A brown glass bottle, half empty. The label reads “Halil Erdem — sleeping drops”.'], ['el', ['Nedim, break the partnership tomorrow and you will be ruined. We will go all the way.', 'H.E.']], ['not', 'Both are lying at the left corner of the table.']] }
    ] },
    { ad: 'Folded newspaper', sayfa: [
      { ad: 'Folded newspaper', b: [['p', 'The Evening Courier, 6 December 1936. A “Karaköy Pier Newsstand” stamp in the top right corner.'], ['not', 'The crossword on an inside page is half done in purple ink. There is a fresh purple smudge on the edge of the page. The paper lies just to the right of the coffee cup.']] }
    ] },
    { ad: 'Steward’s logbook', sayfa: [
      { ad: 'Steward’s logbook', b: [['kayit', [['20.00', 'Departed Karaköy.'], ['20.15', 'Beşiktaş. Passenger Halil Erdem handed in his exit slip and went ashore.'], ['20.22', 'Fresh black coffee served to Mr Nedim.'], ['20.32', 'Steward went down to the lower deck.']]], ['not', 'The cover reads “Ferry no. 68”.']] }
    ] },
    { ad: 'Ticket punch tally', sayfa: [
      { ad: 'Ticket punch tally', b: [['kayit', [['20.32 – 20.36', 'Arnavutköy pier, 11 tickets.'], ['20.37 – 20.44', 'Deck crossings.'], ['20.45 – 20.47', 'Bebek pier, 7 tickets.']]], ['not', 'Conductor Cemal Tamer’s tally. The punch stamps each ticket with its time and cannot be filled in afterwards.']] }
    ] },
    { ad: 'Locked leather briefcase', kilit: { yazi: 'The briefcase lock has four digits. A small label reads “Ferry no. and depot no.”', ipucu: 'The ferry number is on the cover of the steward’s logbook, the depot number on the pier receipt. Ferry first.' }, sayfa: [
      { ad: 'Fountain pen', b: [['p', 'Inside is a fountain pen monogrammed “F.Ö.”. The nib has leaked; the ink is purple.'], ['not', 'The briefcase has been pushed under the seat facing Mr Nedim.']] },
      { ad: 'Ticket', b: [['belge', 'Ferry ticket', ['Karaköy – Sarıyer.', '6 December 1936, boarded 20.00.']]] },
      { ad: 'Folded note', b: [['el', ['Report the counterfeit Samsun tobacco to the revenue office and we are both finished.']]] }
    ] },
    { ad: 'Copied ledger', sayfa: [
      { ad: 'Copied ledger', b: [['p', 'A copy of Nedim Koray’s sealed export ledger. A stamped ferry ticket sits between the pages.'], ['belge', 'Ferry ticket', ['Bebek pier.', '6 December 1936, boarded 20.47.']], ['not', 'Found on the small table by the rear window.']] }
    ] },
    { ad: 'Police file', sayfa: [
      { ad: 'Doctor’s report', b: [['belge', 'Report of death', ['Nedim Koray, 52.', 'Cause: a heavy dose of sleeping medicine stirred into his coffee.', 'Time of death: between 20.40 and 20.45.', 'No sign of a struggle. The coffee in the cup had gone cold.']], ['not', 'The doctor’s note: once the medicine is in the coffee it is in every mouthful, and it kills within minutes of the first sip.']] },
      { ad: 'Statements', b: [['ifade', [['Halil Erdem', 'I came to talk about the partnership. We argued, but I went ashore at Beşiktaş at 20.15 and never came back.', 'The steward’s logbook confirms it.'], ['Muazzez Aksoy', 'I went for some paperwork and boarded at Bebek at 20.47. When I walked into the salon he was lying still at the table.', 'Her stamped ticket confirms it.'], ['Cemal Tamer', 'I served his coffee at 20.22. From 20.32 to 20.47 I was punching tickets on the lower deck.', 'The punch tally confirms it.'], ['Ferit Özkan', 'I boarded at Beşiktaş at 20.15. I stayed out on the open deck the whole way and never entered the first-class salon.', 'It was cold and the deck was empty. Nobody saw him.']]]] }
    ] }
  ],
  soru: [
    { s: 'When was the medicine put in the coffee?', o: ['At 20.22, as it was served', 'After 20.34', 'After 20.47'], a: 'Nedim drank from that coffee at 20.34 and was on his feet. Had the medicine been in it then, he would have died within minutes.' },
    { s: 'Why can’t Cemal the steward be the killer?', o: ['He didn’t make the coffee himself', 'He was on the lower deck from 20.32 to 20.47', 'He went ashore at Bebek'], a: 'The medicine went in after 20.34. At that hour Cemal’s punch is stamping tickets on the lower deck.' },
    { s: 'Who was sitting opposite Nedim at 20.34?', o: null, a: 'Halil went ashore at 20.15 and Muazzez boarded at 20.47. The briefcase under that seat holds Ferit’s pen and his 20.00 Karaköy ticket.' }
  ],
  ipucu: ['Work out when the victim last drank from that coffee. That narrows the hour the poison went in.', 'The bottle and the threatening letter on the table are a distraction. Whoever left them was ashore before the coffee was even served.', 'Ferit said he never entered the salon. The briefcase under the opposite seat and the purple ink on the newspaper say otherwise.'],
  yananMetin: 'While nobody was looking at the station, the newspaper went into the stove. The purple smudge turned to ash.',
  yetmez: 'The prosecutor looked at the paper: “This puts the man in the salon. It does not make him a killer.” He walked free.',
  son: {
    temiz: ['You laid the purple pen from the briefcase beside the smudge on the newspaper. Ferit had nothing left to say.', 'He had boarded at Karaköy at 20.00, not Beşiktaş. While Nedim was at the window signing, the table was his alone.', 'He emptied the bottle Halil had forgotten into the coffee. They put the handcuffs on at Emirgan, before he could step ashore.'],
    golge: ['Ferit talked in the end. But first an innocent person was taken to the station and their name reached the papers.', 'The pen in the briefcase matched the purple smudge on the newspaper, and the 20.00 Karaköy ticket was there too. He had said he never entered the salon.'],
    kacti: ['The ferry pulled in at Emirgan and the crowd poured onto the pier. Ferit Özkan was among them.', 'Next morning a cargo ship’s passenger list carried an invented name. The cup is still on the table.']
  }
},
carsi: {
  ad: 'Closing Time', donem: 'Today', tarih: 'Thursday, 17 December 2026', yer: 'The Grand Bazaar, Cebeci Han',
  kapak: 'The bazaar closed. One account didn’t.',
  giris: ['Şevket Tanır, an amber master, was found dead in his workshop on the upper floor of Cebeci Han. The bazaar had closed at 19.00.', 'Four people wanted to settle accounts with him that evening. All four are hiding something.', 'The police laid out everything they collected on the master’s work table.'],
  suphe: [
    { kim: 'Apprentice', not: 'Şevket found the till short and threatened to sack him.' },
    { kim: 'Silversmith across the way', not: 'Şevket was about to report her for selling under-carat silver.' },
    { kim: 'Former partner', not: 'The shortfalls in the partnership accounts were going to the auditors.' },
    { kim: 'Daughter', not: 'The shop was to be sold and the money left to a foundation.' }
  ],
  delil: [
    { ad: 'The victim’s phone', kilit: { yazi: 'The phone is locked. A small note is stuck to the back: “My code is the same as the alarm code.”', ipucu: 'A freshly printed email from the alarm company is sitting on the printer. The new code is in it.' }, sayfa: [
      { ad: 'Messages', b: [['kayit', [['18.21', 'Berk: “I’ll put the money back on Monday, don’t tell anyone.”'], ['18.33', 'Sinan: “This doesn’t end here, Şevket. Don’t wait for Monday.”'], ['18.50', 'Derya: “Still at the courier, dad, the queue is long.”']]], ['not', 'All three arrived on the evening of 17 December. Şevket answered none of them.']] }
    ] },
    { ad: 'Gate camera log', sayfa: [
      { ad: 'Gate camera log', b: [['kayit', [['18.20', 'Derya Tanır, Beyazıt Gate, out.'], ['18.24', 'Berk Dallı, Beyazıt Gate, out.'], ['18.42', 'Sinan Yurtseven, Beyazıt Gate, out.'], ['18.44', 'Nuruosmaniye Gate, in. Camel coat, yellow scarf. Face not visible.'], ['19.02', 'Nuruosmaniye Gate, out. Camel coat, yellow scarf. Face not visible.']]], ['not', 'The extract the police made: the passages of these four, and every entry in the hours of the death they could not identify. None of those who left came back in.']] }
    ] },
    { ad: 'Café card record', sayfa: [
      { ad: 'Café card record', b: [['kayit', [['18.43', 'Berk Dallı paid by card.'], ['19.08', 'Second payment, same card.']]], ['not', 'The café at Beyazıt. Its till camera shows Berk at the same table from 18.41 to 19.19.']] }
    ] },
    { ad: 'Courier receipt', sayfa: [
      { ad: 'Courier receipt', b: [['belge', 'Çemberlitaş branch', ['Sender: Derya Tanır.', 'Handed in at: 18.36.']], ['not', 'The clerk’s note: “She was wearing a camel coat and a yellow scarf. Dropped the parcel and left straight away.” No record of her waiting at the branch.']] }
    ] },
    { ad: 'Tablet', sayfa: [
      { ad: 'Tablet', b: [['p', 'Nurten Akyol’s tablet. A video call recording is still open on it.'], ['kayit', [['18.18', 'Call started.'], ['18.47', 'Nurten on screen, in her own shop.'], ['18.58', 'Nurten on screen, in her own shop.'], ['19.12', 'Call ended.']]], ['not', 'The recording never breaks. Nurten does not leave the frame once in the whole call.']] }
    ] },
    { ad: 'Email from the alarm company', sayfa: [
      { ad: 'Email from the alarm company', b: [['belge', 'From the security company', ['17 December 2026, 16.40', 'The workshop alarm code was changed today.', 'New code: 4816', 'Do not share the code with anyone.']], ['not', 'Fresh out of the printer, the sheet still in the tray.']] }
    ] },
    { ad: 'Email on the corkboard', sayfa: [
      { ad: 'Email on the corkboard', b: [['belge', 'Email to his lawyer', ['17 December 2026, 16.52', 'On Monday I’ll bring Sinan’s invoices. I’ll tell you about Nurten’s under-carat business too.', 'I’m selling the shop and leaving the money to a foundation. Derya was furious when she heard.']], ['not', 'Pinned to the corkboard.']] }
    ] },
    { ad: 'Police file', sayfa: [
      { ad: 'Incident report', b: [['belge', 'Incident report', ['Şevket Tanır, 61.', 'Death from a single blow. The coroner puts it between 18.45 and 19.05.', 'No forced entry. The till is 15,000 lira short.', 'The bazaar closed at 19.00; the gates were locked once the last traders had gone.']], ['not', 'The night watchman found the workshop door ajar at 19.35.']] },
      { ad: 'Statements', b: [['ifade', [['Berk Dallı', 'We argued at 18.18, he was going to sack me. I left by the Beyazıt Gate at 18.24 and was at the café until 19.20.', 'Partly confirmed. The gate log shows him leaving; the hours at the café need checking separately.'], ['Nurten Akyol', 'From 18.18 to 19.12 I was on a video call with a customer in my shop. I never went up to the workshop again.', 'Partly confirmed. The start of the call is clear; where she was during it needs checking against the recording.'], ['Sinan Yurtseven', 'I left the workshop at 18.38 and the Beyazıt Gate at 18.42. Then I went to my depot in Mahmutpaşa.', 'Partly confirmed. The gate log shows him leaving; there is nothing on file for when he reached the depot.'], ['Derya Tanır', 'I left my father at 18.16. I was at the Çemberlitaş courier at 18.36 and didn’t leave the branch until 19.15.', 'Partly confirmed. The receipt shows the hand-in; how long she stayed is not on it.']]]] }
    ] }
  ],
  soru: [
    { s: 'Who took the 15,000 lira from the till?', o: null, a: 'Berk wrote at 18.21 that he would put the money back on Monday. The missing cash is a separate business, not the motive for murder.' },
    { s: 'Do the hours Berk spent at the café cover the time of death?', o: ['No, he paid at 18.43 and left', 'Yes, the till camera shows him at the same table from 18.41 to 19.19', 'A card record doesn’t prove he was there'], a: 'The two payments and the till camera together keep Berk at the café through the whole window.' },
    { s: 'Had the time of death begun when Sinan left the bazaar?', o: ['Yes, it was well under way', 'No, he left at 18.42 and the window starts at 18.45', 'Sinan never left the bazaar that evening'], a: 'The gate log shows him out at 18.42, and he came back through no gate after that. A threatening message doesn’t make him the killer.' }
  ],
  ipucu: ['The time on a receipt does not tell you how long someone stayed. Read the clerk’s note under it.', 'Two lines in the gate log have no visible face. Compare what that person was wearing with the clothes in the other evidence.', 'The camel coat and yellow scarf the courier clerk wrote down are on the person who enters at 18.44 and leaves at 19.02. Put those times beside Derya’s statement.'],
  yananMetin: 'Someone came into the workshop in the night. The email is gone from the corkboard, pin and all.',
  yetmez: 'The prosecutor pushed the paper back: “This shows a motive. It does not show a lie.” She walked free.',
  son: {
    temiz: ['You laid the camel coat from the gate log beside the courier clerk’s note. Derya went quiet.', 'She had dropped the parcel at 18.36 and left straight away. At 18.44 she came back into the bazaar through the Nuruosmaniye Gate, and left again at 19.02.', 'At 18.50, writing “still at the courier” to her father, she was on the stairs of Cebeci Han.'],
    golge: ['Derya talked in the end. But first the wrong person spent a night in a cell.', 'The coat and scarf the courier clerk wrote down were on the person who came in at 18.44. She had never waited at the branch at all.'],
    kacti: ['After the second mistake Derya took her father’s card as well and walked out of the bazaar.', 'When Cebeci Han opened in the morning, all that was left of her was a yellow scarf.']
  }
},
hisar: {
  ad: 'Night at the Fortress', donem: '1757', tarih: 'Hijri 1171, early winter', yer: 'Rumeli Hisarı pier, a wooden mansion',
  kapak: 'A half-finished cup of sherbet.',
  giris: ['Rain since mid-afternoon had turned the shore road to mud. Hasan the night watchman found Hüseyin Efendi, a timber merchant, dead at his desk in the mansion above the pier.', 'There is poison in the silver pitcher on the table and in the half-finished cup.', 'All four of them had an account to settle with him that evening.'],
  suphe: [
    { kim: 'His clerk', not: 'The timber ledger is four hundred kuruş short.' },
    { kim: 'His sister', not: 'Their shared mansion is being given to a foundation by her brother alone.' },
    { kim: 'Boat captain', not: 'His cargo was written off as rotten and his money withheld.' },
    { kim: 'Foundation steward', not: 'He stood surety for Hüseyin Efendi.' }
  ],
  delil: [
    { ad: 'Unsealed letter', sayfa: [
      { ad: 'Unsealed letter', b: [['el', ['Selim, the timber ledger for the last two months is four hundred kuruş short.', 'Come this evening and settle it, or tomorrow morning I go to the judge with a petition.', 'I have locked the ledger away.', 'Hüseyin']], ['not', 'Unsealed. Lying at the top left corner of the table.']] }
    ] },
    { ad: 'Pier register', sayfa: [
      { ad: 'Pier register', b: [['kayit', [['1.50', 'Selim Çelebi crossed by boat to Anadolu Hisarı.'], ['2.10', 'Murtaza Ağa tied up his timber boat.'], ['2.40', 'A passenger with a shawl over the face came off the boat from Bebek, paid, and went up the slope.'], ['3.45', 'Selim Çelebi came back from the far shore.']]], ['not', 'The pier steward writes down each crossing by the hour he hears from the fortress timekeeper’s room.']] }
    ] },
    { ad: 'Watchman and neighbour sheet', sayfa: [
      { ad: 'Watchman and neighbour sheet', b: [['ifade', [['Ayşe Hatun, the neighbour', 'Emine Hanım came into her house at 2.15. We sat in the same room with her sick grandchild until 3.40.', ''], ['Hasan, the night watchman', 'Murtaza Ağa was on his boat from 2.10 to 2.25. From 2.25 to 2.35 he argued with Hüseyin Efendi on the doorstep and never went inside. After that he was by his lantern on the boat until 3.30.', '']]], ['not', 'Two sealed sheets, at the top middle of the table.']] }
    ] },
    { ad: 'Imam and coffee-house sheet', sayfa: [
      { ad: 'Imam and coffee-house sheet', b: [['ifade', [['Lütfi the coffee-house keeper, Anadolu Hisarı', 'Selim Çelebi came in at 2.10 and never left my sight until 3.30.', ''], ['Veli Efendi, imam of the fortress mosque', 'İsmail Efendi came to the mosque at 2.55 and we sat until 3.30. The rain had turned the road to a bog, yet his boots were spotless. It astonished me.', '']]]] }
    ] },
    { ad: 'Timber tally receipt', sayfa: [
      { ad: 'Timber tally receipt', b: [['belge', 'Tally of Murtaza Ağa’s boat', ['Sixty pine poles arrived, eighteen of them rotten.', 'Forty-two sound poles taken in.', 'The load was stacked at the pier facing the fortress’s three great towers.', 'The price of the rotten timber was deducted from what he is owed.']], ['muhur', 'Hüseyin', '1171']] }
    ] },
    { ad: 'Evening note', sayfa: [
      { ad: 'Evening note', b: [['p', 'A small sheet beside the silver sherbet pitcher. A half-finished cup stands next to it.'], ['el', ['At 2.15: after Emine left I drank a cup of the cinnamon sherbet she brought. It did me good.', 'So as not to forget the chest code: the number of the fortress’s great towers, then today’s count of sound pine poles.']]] }
    ] },
    { ad: 'Locked walnut chest', kilit: { yazi: 'The brass lock on the chest has three rings, each with numbers on it. Persian work.', ipucu: 'The note beside the sherbet pitcher gives the rule. Both numbers are written on the timber tally receipt.' }, sayfa: [
      { ad: 'Sealed bond', b: [['belge', 'Bond of debt', ['İsmail Efendi, steward of the foundation, drew eight hundred kuruş from its treasury and put it into the timber trade, and has not repaid it when due.', 'If he does not make up the money tomorrow morning, the matter goes to the foundation’s inspector.']], ['muhur', 'Hüseyin', '1171']] }
    ] },
    { ad: 'Magistrate’s file', sayfa: [
      { ad: 'Incident report', b: [['belge', 'Incident report', ['Hüseyin Efendi, timber merchant, 58.', 'Time of death between 3.00 and 3.25.', 'A fast-acting poison was stirred into the sherbet in the pitcher and the cup; it kills within a quarter of an hour of being drunk.', 'No sign of forced entry or theft.']], ['not', 'The hours are reckoned from sunset: the evening call to prayer counts as 12.00, and hour 1 is an hour after it.']] },
      { ad: 'Statements', b: [['ifade', [['Selim Çelebi', 'I came at 1.15 about the ledger and we argued. I left at 1.45 and crossed by boat at 1.50, and came back at 3.45.', 'Partly confirmed. The crossing is in the pier register; what was said in the room is not confirmed.'], ['Emine Hanım', 'At 2.00 I took my brother hot cinnamon sherbet. We talked a little, I left at 2.10, went home and did not go out again.', 'Partly confirmed. It is known she brought the sherbet; what was said is not confirmed.'], ['Murtaza Ağa', 'At 2.25 I came to the door about my money and we talked without my going in. At 2.35 I went down to my boat and stayed there until morning.', 'Partly confirmed. His boat was at the pier; the reason for the argument at the door is not confirmed.'], ['İsmail Efendi', 'At 2.15 I set out on foot from Bebek, walked the muddy road and reached the mosque at 2.55. I never called on Hüseyin.', 'Partly confirmed. The hour he reached the mosque is known; how he came from Bebek is not.']]]] }
    ] }
  ],
  soru: [
    { s: 'When was the poison put in the sherbet?', o: ['At 2.00, as the sherbet was brought to the house', 'After 2.15', 'After 3.25'], a: 'Hüseyin Efendi drank a cup of that sherbet at 2.15 and was still arguing at his door at 2.35. A poison that kills within a quarter of an hour cannot have been in the pitcher then.' },
    { s: 'Where was Selim Çelebi in the hours the poison went in?', o: ['Waiting for a boat at the pier', 'In the mansion garden', 'On the far shore, at the coffee house in Anadolu Hisarı'], a: 'The pier register has him crossing at 1.50 and returning at 3.45, and the coffee-house keeper says he never left between 2.10 and 3.30.' },
    { s: 'Who saw that Murtaza Ağa never entered the room?', o: ['Hasan, the night watchman', 'Veli Efendi, the imam', 'Ayşe Hatun, the neighbour'], a: 'The watchman wrote that the argument happened on the doorstep and that Murtaza then stayed on his boat until 3.30.' }
  ],
  ipucu: ['Look at how fast the poison kills and at when the victim last drank the sherbet. Whoever brought it need not be whoever poisoned it.', 'Read the 2.40 entry in the pier register beside what the imam says about the muddy road and the clean boots.', 'İsmail Efendi said he walked from Bebek through the mud, yet his boots were spotless. He came ashore at 2.40 and had time to call at the mansion before the mosque.'],
  yananMetin: 'In the confusion at the mansion the sealed bond was taken from the chest and thrown on the brazier. The chest still opens, but it is empty.',
  yetmez: 'The magistrate pushed the paper back: “This does not show the man lied.” He walked free.',
  son: {
    temiz: ['You laid the 2.40 entry from the pier register beside the imam’s word about the clean boots. İsmail Efendi’s lie came apart.', 'He had not walked the muddy road from Bebek; he came by boat with a shawl over his face. The eight hundred kuruş he had taken from the foundation treasury was going to the inspector in the morning.', 'The moment Hüseyin Efendi turned his back, he emptied the poison into the pitcher and walked on to the mosque.'],
    golge: ['İsmail Efendi talked in the end. But first an innocent person spent a night in a cell.', 'He was the shawled passenger who came ashore at 2.40. He had said he walked the muddy road, and his boots were spotless.'],
    kacti: ['After the second mistake İsmail Efendi went down the back lane to the pier and jumped into a boat in the dark.', 'In the morning all that was left in the mansion was a half-finished cup of sherbet and questions nobody answered.']
  }
}
};
window.DAILY_EN = [
  { ad: 'The Stopped Lift', m: 'A safe was emptied on the tenth floor of an apartment tower around two o’clock.', f: ['The building had no power between 13.50 and 14.30. The generator was broken too.'], s: [[null, 'At ten past two I took the lift to the tenth floor and saw nobody.'], [null, 'I was walking down the stairs by the light of my phone.'], [null, 'I was on the balcony. When the lights came back I checked the time: half past two.']], a: 'A lift doesn’t run without power.' },
  { ad: 'A Wire from Ankara', m: 'At a hotel in Sirkeci, a jeweller’s bag was stolen at 10.40 in the morning.', f: ['The Ankara train takes all night to reach Istanbul.', 'Hotel register: Mr Cemil checked in at 10.30 this morning.'], s: [[null, 'I sent a wire from Ankara with my own hands at 9.15 this morning.'], [null, 'I was at the hairdresser from nine to eleven, here is the slip.'], [null, 'I waited on twelve tables in the dining room until eleven.']], a: 'Nobody in Ankara at 9.15 can be in Sirkeci at 10.30. Someone else sent the wire for him.' },
  { ad: 'Night in the Bazaar', m: 'A jeweller’s cabinet in the Grand Bazaar was robbed at night. No door was forced.', f: ['The bazaar closes at the evening call to prayer and opens in the morning.', 'The watchmen saw Hasan enter first that morning.'], s: [[null, 'I left before evening and slept at the inn.'], [null, 'When the gate opened I was the first one in, and I found the cabinet robbed.'], [null, 'The three of us watchmen stood at the gate all night.']], a: 'Nobody saw Davut come in, because he never left. He spent the night inside the bazaar.' },
  { ad: 'Dry Asphalt', m: 'At ten at night a motorbike was stolen from a car park and carried off in a car.', f: ['The rain began at 21.00 and lasted until morning.', 'In the morning the ground under Seda’s and Barış’s cars was dry. Under Onur’s it was wet.'], s: [[null, 'I parked at seven and never came down again.'], [null, 'I parked at half past eight and didn’t touch it until morning.'], [null, 'I left it at six and took the metro in the evening.']], a: 'Had Onur parked before the rain, the ground under his car would have stayed dry.' },
  { ad: 'The South Wind', m: 'A safe was cracked in a Karaköy warehouse at eight in the evening.', f: ['Evening paper: “No ferries sailed today because of the south wind.”'], s: [[null, 'I was at rehearsal in Beyoğlu, the whole company saw me.'], [null, 'I was at the tram depot, the watchman stamped my card.'], [null, 'At eight I was just stepping off the Kadıköy ferry.']], a: 'No ferry sailed that day. Nevzat was already in Karaköy.' },
  { ad: 'Noon Coffee', m: 'A spice seller’s purse was stolen in Tahtakale at noon.', f: ['It is the tenth day of Ramadan. Coffeehouses stay closed until sunset.'], s: [[null, 'I was in the mosque, the imam was beside me.'], [null, 'I sat in the coffeehouse, drank my coffee and left.'], [null, 'I was kneading dough for the evening at the bakery, my master saw me.']], a: 'No coffeehouse was open at that hour.' },
  { ad: 'Tuesday', m: 'An antiques dealer in Sultanahmet was robbed at noon on a Tuesday.', f: ['Topkapı Palace is closed on Tuesdays.'], s: [[null, 'I was in the Basilica Cistern, here is my ticket.'], [null, 'I was running in Gülhane Park, my watch recorded it.'], [null, 'I was walking around the Harem in Topkapı Palace at that hour.']], a: 'The palace is closed on Tuesdays. Levent was somewhere else.' },
  { ad: 'No Lantern', m: 'A silver ewer was stolen from a mansion at night. There are fresh drops of candle wax at the door.', f: ['Walking at night without a lantern is forbidden.', 'Watchman: “I stopped everyone in the street and not one was without a lantern.”'], s: [[null, 'My lantern is broken, I sat at home all night.'], [null, 'I passed with my lantern and greeted the watchman.'], [null, 'I went out, but I had no lantern. I never passed the mansion.']], a: 'Without a lantern Recep would have been stopped. He had one, and its wax dripped at the mansion’s door.' },
  { ad: 'New Letters', m: 'A dead merchant’s will has turned up, dated 1926. Someone forged it.', f: ['The will is written in today’s Latin letters.', 'Turkey adopted the new letters in 1928. Before that Turkish was written in Arabic script.'], s: [[null, 'My uncle wrote it in 1926, before my very eyes.'], [null, 'I had never heard of any such will.'], [null, 'I am the notary. Nobody brought me any paper that year.']], a: 'In 1926 nobody would have written a will in the new letters. Şefik claimed he watched it being written.' },
  { ad: 'Time Difference', m: 'An office safe in Istanbul was opened at exactly eight in the evening.', f: ['It is December. London is three hours behind Istanbul.'], s: [[null, 'I was at the cinema, the film ended at nine, here is my ticket.'], [null, 'When it was eight in Istanbul I was in London. It was eight there too, I was watching the eight o’clock news.'], [null, 'I was at the gym, the turnstile has a record.']], a: 'When it is eight in Istanbul it is five in London. Kemal never went to London.' },
  { ad: 'Tracks in the Snow', m: 'A purse of gold was stolen from a house at night.', f: ['The snow stopped at the evening call to prayer.', 'There is one line of footprints at the door, leading away from the house.'], s: [[null, 'I was inside from the evening on and didn’t leave until morning.'], [null, 'I went to the neighbour’s before the snow stopped and stayed there.'], [null, 'At midnight I came to the door and knocked. Nobody answered.']], a: 'Had Bekir come to the door, there would be tracks leading to it. The only line leads away, because he was inside.' },
  { ad: 'The Playing Record', m: 'At a party, a pearl necklace vanished between nine and half past.', f: ['One side of a shellac record lasts three or four minutes.'], s: [[null, 'I was in my room upstairs with the maid.'], [null, 'I put on a record and dozed off in the armchair. I woke half an hour later and it was still playing.'], [null, 'I was talking to the driver in the garden.']], a: 'The record would have ended in four minutes. To play for half an hour, someone has to stand beside it.' },
  { ad: 'Sunset', m: 'A small painting was stolen from a gallery in Karaköy as the sun went down.', f: ['Üsküdar lies to the east of Karaköy.'], s: [[null, 'I was on the ferry, I tapped my card.'], [null, 'I was on the shore in Karaköy. I watched the sun set behind Üsküdar.'], [null, 'I was in my shop, my camera recorded it.']], a: 'The sun sets in the west. Seen from Karaköy it can only rise behind Üsküdar.' },
  { ad: 'Tulips in July', m: 'Rare tulip bulbs were stolen at night from a mansion’s storeroom.', f: ['It is July.', 'Tulips bloom in spring. By summer no flower is left above the ground.'], s: [[null, 'I walked through the garden and looked at the tulips in bloom. I never went near the storeroom.'], [null, 'I dug up the bulbs in June and put them in the storeroom myself.'], [null, 'I was ill, the midwife was with me all night.']], a: 'There are no tulips in bloom in July. Şakir only saw them as bulbs, in the storeroom.' }
];
