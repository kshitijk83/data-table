import { writeFileSync } from 'fs'
import { nanoid } from 'nanoid'

// Naruto character names
const baseNames = [
  'Naruto Uzumaki', 'Sasuke Uchiha', 'Sakura Haruno', 'Kakashi Hatake',
  'Hinata Hyuga', 'Shikamaru Nara', 'Ino Yamanaka', 'Choji Akimichi',
  'Rock Lee', 'Neji Hyuga', 'Tenten', 'Might Guy',
  'Gaara', 'Temari', 'Kankuro', 'Jiraiya',
  'Tsunade', 'Orochimaru', 'Itachi Uchiha', 'Kisame Hoshigaki',
  'Deidara', 'Sasori', 'Pain', 'Konan',
  'Obito Uchiha', 'Madara Uchiha', 'Hashirama Senju', 'Tobirama Senju',
  'Hiruzen Sarutobi', 'Minato Namikaze', 'Kushina Uzumaki', 'Asuma Sarutobi',
  'Kurenai Yuhi', 'Shino Aburame', 'Kiba Inuzuka', 'Akamaru',
  'Iruka Umino', 'Anko Mitarashi', 'Yamato', 'Sai',
  'Killer Bee', 'A (Raikage)', 'Mei Terumi', 'Onoki',
  'Danzo Shimura', 'Kabuto Yakushi', 'Hidan', 'Kakuzu',
  'Zetsu', 'Nagato', 'Yahiko', 'Shisui Uchiha',
  'Izuna Uchiha', 'Indra Otsutsuki', 'Ashura Otsutsuki', 'Hagoromo Otsutsuki',
  'Kaguya Otsutsuki', 'Hamura Otsutsuki', 'Toneri Otsutsuki', 'Momoshiki Otsutsuki',
  'Kinshiki Otsutsuki', 'Boruto Uzumaki', 'Sarada Uchiha', 'Mitsuki',
  'Kawaki', 'Himawari Uzumaki', 'Konohamaru Sarutobi', 'Hanabi Hyuga',
  'Metal Lee', 'Inojin Yamanaka', 'Shikadai Nara', 'Chocho Akimichi',
  'Zabuza Momochi', 'Haku', 'Suigetsu Hozuki', 'Karin Uzumaki',
  'Jugo', 'Tayuya', 'Kidomaru', 'Sakon',
  'Jirobo', 'Kimimaro', 'Guren', 'Utakata',
  'Fu', 'Han', 'Roshi', 'Yagura',
  'Chiyo', 'Ebizo', 'Pakura', 'Maki',
]

const locations = ['Konoha', 'Suna', 'Kiri', 'Iwa', 'Kumo'] as const
const healthStatuses = ['Healthy', 'Injured', 'Critical'] as const

// Suffixes to create variations
const suffixes = [
  '', 'Jr.', 'II', 'III', 'Clone', 'Shadow', 'Elder', 'Young',
  'Sage', 'Warrior', 'Master', 'Apprentice', 'Guardian', 'Protector'
]

interface Character {
  id: string
  name: string
  location: typeof locations[number]
  health: typeof healthStatuses[number]
  power: number
}

function generateCharacters(count: number): Character[] {
  const characters: Character[] = []
  const usedNames = new Set<string>()

  for (let i = 0; i < count; i++) {
    const baseName = baseNames[i % baseNames.length]
    const suffix = suffixes[Math.floor(i / baseNames.length) % suffixes.length]
    
    let name = suffix ? `${baseName} ${suffix}` : baseName
    
    // Ensure unique names by adding a number if needed
    let uniqueName = name
    let counter = 1
    while (usedNames.has(uniqueName)) {
      uniqueName = `${name} ${counter}`
      counter++
    }
    usedNames.add(uniqueName)

    const character: Character = {
      id: nanoid(10),
      name: uniqueName,
      location: locations[Math.floor(Math.random() * locations.length)],
      health: healthStatuses[Math.floor(Math.random() * healthStatuses.length)],
      power: Math.floor(Math.random() * 9901) + 100, // 100 to 10000
    }

    characters.push(character)
  }

  return characters
}

// Generate 1000+ characters
const characters = generateCharacters(1200)

const db = {
  characters,
}

writeFileSync('db.json', JSON.stringify(db, null, 2))

console.log(`Generated ${characters.length} characters in db.json`)
