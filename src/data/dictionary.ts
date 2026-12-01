// Generated from the original static site data files. Content is verbatim.
import type { ChipData, ChipLabels } from './types';

export const DICTIONARY: ChipData = {
  "2FA / MFA?": {
    "category": "Security Tools & Defenses",
    "title": "Two-Factor Authentication (2FA) / Multi-Factor Authentication (MFA)",
    "definition": "An identity verification method requiring users to provide two or more distinct credentials—such as a password and a device code—before gaining account access.",
    "example": "Entering your password on a website, then entering a 6-digit verification code sent to your phone to finish logging in."
  },
  "Malware?": {
    "category": "Threats & Attacks",
    "title": "Malware",
    "definition": "An umbrella term for any software intentionally designed to cause damage, gain unauthorized access, or silently exploit a device or network.",
    "example": "Downloading a free file converter from an unverified website that secretly installs a program in the background to track your online activity."
  },
  "Insider Threat?": {
    "category": "Technical Concepts & Jargon",
    "title": "Insider Threat",
    "definition": "A security risk originating from within the organization, such as a current or former employee using their legitimate access maliciously or negligently.",
    "example": "A departing sales representative downloading the company's entire customer contact list onto a USB drive before leaving for a competitor."
  },
  "Firewall?": {
    "category": "Security Tools & Defenses",
    "title": "Firewall",
    "definition": "A network security system that monitors and filters incoming and outgoing network traffic based on an organization's predetermined security policies.",
    "example": "A network security filter that blocks an unauthorized foreign computer from attempting to connect to your office network."
  },
  "Social Engineering?": {
    "category": "Threats & Attacks",
    "title": "Social Engineering",
    "definition": "The tactic of manipulating human psychology rather than exploiting software vulnerabilities to trick individuals into breaking security protocols or handing over confidential access.",
    "example": "A scammer calling a receptionist pretending to be from internal IT, asking for their password to \"resolve an urgent technical issue.\""
  },
  "Passkey?": {
    "category": "Security Tools & Defenses",
    "title": "Passkey",
    "definition": "A passwordless authentication credential built on cryptographic standards that allows users to sign in using their device’s local authentication methods.",
    "example": "Logging into a website using your phone's Face ID or fingerprint instead of creating and typing out a traditional password."
  },
  "Data Breach?": {
    "category": "Threats & Attacks",
    "title": "Data Breach",
    "definition": "A security incident where unauthorized parties successfully gain access to, view, copy, or exfiltrate private or protected organizational data.",
    "example": "A hotel chain's database getting hacked, resulting in millions of guest names, passport numbers, and payment details being leaked online."
  },
  "VPN?": {
    "category": "Security Tools & Defenses",
    "title": "VPN (Virtual Private Network)",
    "definition": "An encrypted connection over the public internet that masks a user’s IP address and secures transmitted data from interceptors or network monitoring.",
    "example": "Using public Wi-Fi at a coffee shop with a VPN active so other people on the network cannot see your online activity."
  },
  "Shadow IT?": {
    "category": "Technical Concepts & Jargon",
    "title": "Shadow IT",
    "definition": "Technology, apps, or cloud services used by employees for work without the knowledge or approval of the company's IT department.",
    "example": "A marketing team using an unapproved, free online file-sharing site to send client documents because the company's official portal feels too slow."
  },
  "Password Manager?": {
    "category": "Security Tools & Defenses",
    "title": "Password Manager",
    "definition": "An encrypted application designed to generate, retrieve, and manage complex, unique passwords for all online services within a single secure vault.",
    "example": "An app like 1Password creating and storing strong 20-character passwords for all your accounts so you only have to remember one master key."
  },
  "Spyware?": {
    "category": "Threats & Attacks",
    "title": "Spyware",
    "definition": "Secretly installed software that covertly monitors user behavior, collects activity logs, and transmits personal data to external third parties.",
    "example": "A weather app that quietly records your location data, call history, and contact list, sending them to an advertising company."
  },
  "Zero Trust?": {
    "category": "Technical Concepts & Jargon",
    "title": "Zero Trust",
    "definition": "A strategic cybersecurity architecture that operates on the default assumption that every user and device inside or outside the network boundary must be verified continually.",
    "example": "A company system requiring employees to re-verify their identity with a security code every time they open a different sensitive file folder."
  },
  "Endpoint Protection?": {
    "category": "Technical Concepts & Jargon",
    "title": "Endpoint Protection",
    "definition": "The practice and tools used to secure individual user devices—such as laptops, smartphones, and tablets—that connect to a corporate network.",
    "example": "Installing security software on every employee laptop that scans local drives, restricts unauthorized app installations, and isolates infected devices."
  },
  "Keylogger?": {
    "category": "Threats & Attacks",
    "title": "Keylogger",
    "definition": "Surveillance software or hardware configured to capture and record every keystroke typed on a keyboard, targeting credentials and sensitive inputs.",
    "example": "Typing your online banking password while a hidden tracking script records every character you enter to steal your login info."
  },
  "SIM Swapping?": {
    "category": "Technical Concepts & Jargon",
    "title": "SIM Swapping",
    "definition": "A scam where a fraudster tricks a mobile phone carrier into transferring a victim's phone number to a new SIM card controlled by the attacker.",
    "example": "A scammer convincing your mobile phone provider that they lost \"their\" phone, allowing them to receive your text messages and intercept your 2FA login codes."
  },
  "Encryption?": {
    "category": "Security Tools & Defenses",
    "title": "Encryption",
    "definition": "The cryptographic encoding of data into an unreadable format using algorithms, ensuring that only parties with the correct decryption key can read it.",
    "example": "Messaging apps scrambling your chat into unreadable code while in transit so hackers cannot intercept and read your messages."
  },
  "Supply Chain Attack?": {
    "category": "Technical Concepts & Jargon",
    "title": "Supply Chain Attack",
    "definition": "A cyberattack where hackers break into a trusted third-party vendor or software provider to secretly gain access to thousands of their customers.",
    "example": "Hackers infecting a software update sent out by an accounting app, which then automatically installs malware onto every company that uses that app."
  },
  "Trojan?": {
    "category": "Threats & Attacks",
    "title": "Trojan (or Trojan Horse)",
    "definition": "Malicious software disguised as a legitimate, useful application to deceive users into installing it on their systems.",
    "example": "Downloading a tool that promises to speed up your computer, but secretly opens a backdoor for hackers to access your private files."
  },
  "DDoS Attack?": {
    "category": "Threats & Attacks",
    "title": "DDoS Attack (Distributed Denial of Service)",
    "definition": "A cyberattack that intentionally overwhelms a server or service with massive volumes of automated internet traffic, rendering it inaccessible to real users.",
    "example": "An online store going down on a major shopping holiday because a network of hijacked devices floods its site with fake visits."
  },
  "Biometrics?": {
    "category": "Security Tools & Defenses",
    "title": "Biometrics",
    "definition": "Authentication technologies that verify a user's identity based on unique physical traits, such as fingerprints, facial geometry, or iris scans.",
    "example": "Scanning your thumbprint or face on your phone's sensor to unlock your device or confirm a payment."
  },
  "Typosquatting?": {
    "category": "Technical Concepts & Jargon",
    "title": "Typosquatting (URL Hijacking)",
    "definition": "Registering fake web addresses that look almost identical to popular website names, hoping users make a typing mistake and land on a fraudulent site.",
    "example": "A scammer registering gogle.com or paypa1.com to host a fake login page that steals credentials when someone makes a typo."
  },
  "Phishing?": {
    "category": "Threats & Attacks",
    "title": "Phishing",
    "definition": "A fraud technique where cybercriminals pose as trusted organizations or individuals via email, messaging, or phone to trick victims into revealing sensitive personal or financial information.",
    "example": "Receiving an email designed to look exactly like a message from Apple, claiming your account will be locked unless you click a link to verify your credit card details."
  },
  "Antivirus?": {
    "category": "Security Tools & Defenses",
    "title": "Antivirus / Anti-Malware",
    "definition": "Security software designed to actively scan system memory and storage drives to identify, isolate, and remove malicious code.",
    "example": "Security software scanning a downloaded file, identifying malicious code, and isolating it before it can open."
  },
  "Attack Surface?": {
    "category": "Technical Concepts & Jargon",
    "title": "Attack Surface",
    "definition": "The total number of points or entryways where an attacker could try to break into a system or network.",
    "example": "A business closing down unused cloud accounts, deleting old employee logins, and shutting down unnecessary web ports to make their digital \"target area\" smaller."
  },
  "Ransomware Attack?": {
    "category": "Threats & Attacks",
    "title": "Ransomware Attack",
    "definition": "A specialized form of malware that encrypts a victim’s files or locks their operating system, holding the data hostage until a payment key is purchased.",
    "example": "A law firm's files suddenly become unreadable, displaying a message stating that case records will remain locked unless a cryptocurrency payment is made within 48 hours."
  },
  "Security Patch?": {
    "category": "Security Tools & Defenses",
    "title": "Patch / Security Update",
    "definition": "A targeted software update released by developers to address known security vulnerabilities, functional bugs, or performance flaws within an application.",
    "example": "Downloading an update for your phone's operating system that specifically fixes a newly discovered security flaw."
  },
  "Botnet?": {
    "category": "Threats & Attacks",
    "title": "Botnet",
    "definition": "A network of compromised internet-connected devices controlled remotely by an attacker to execute coordinated tasks on a large scale.",
    "example": "A hacker taking control of thousands of infected smart TVs and using them together to send millions of spam emails at once."
  },
  "Spoofing?": {
    "category": "Threats & Attacks",
    "title": "Spoofing",
    "definition": "The act of falsifying identity data—such as an email header, phone number, or web address—to appear as a trusted, legitimate source.",
    "example": "Getting a phone call that displays your bank's name on caller ID, even though the call is originating from an overseas scammer."
  },
  "Pen Test?": {
    "category": "Technical Concepts & Jargon",
    "title": "Penetration Testing (Pen Test)",
    "definition": "An authorized, simulated cyberattack against an organization's computer systems to evaluate security defenses and identify fixable vulnerabilities.",
    "example": "Hiring a cybersecurity firm to attempt to ethically hack into your company's web app to find security gaps before real attackers do."
  },
  "Adware?": {
    "category": "Threats & Attacks",
    "title": "Adware",
    "definition": "Unwanted software that forcibly injects intrusive advertisements into your browsing sessions, often degrading device performance and redirecting web traffic.",
    "example": "A program that constantly opens pop-up ads for questionable products every time you open your web browser."
  },
  "Zero-Day?": {
    "category": "Threats & Attacks",
    "title": "Zero-Day Vulnerability",
    "definition": "A software security flaw that is known to attackers before the developer becomes aware of it or releases a security patch.",
    "example": "Hackers discovering a security hole in a popular web browser and exploiting it before the browser's engineers know the flaw exists."
  },
  "Credential Stuffing?": {
    "category": "Threats & Attacks",
    "title": "Credential Stuffing",
    "definition": "An automated attack where hackers use large databases of previously leaked username and password pairs to systematically attempt logins across hundreds of popular websites.",
    "example": "An attacker taking a password leaked from a food delivery app and testing it on PayPal and Amazon to see if you reused the same login."
  },
  "Virus?": {
    "category": "Threats & Attacks",
    "title": "Virus",
    "definition": "Malicious code that embeds itself within legitimate files or executable programs, executing and spreading only when a user runs the infected file.",
    "example": "Opening an infected Word document attached to an email, which runs a script that corrupts your system files and emails itself to your contacts."
  },
  "Dark Web?": {
    "category": "Technical Concepts & Jargon",
    "title": "Dark Web",
    "definition": "A hidden subset of the internet hosted on overlay networks that requires specific configurations or software to access, providing high levels of anonymity.",
    "example": "A hidden set of websites requiring special privacy software to visit, where stolen credit cards and passwords are sold."
  },
  "MFA Fatigue?": {
    "category": "Technical Concepts & Jargon",
    "title": "MFA Fatigue Attack (Prompt Bombing)",
    "definition": "A tactic where a hacker repeatedly triggers login security notifications on your phone until you get annoyed or confused and tap \"Approve.\"",
    "example": "Getting 50 consecutive login verification pop-ups on your phone at 2:00 AM until you accidentally hit \"Approve\" just to make the notifications stop."
  },
  "Data Loss Prevention?": {
    "category": "Technical Concepts & Jargon",
    "title": "Data Loss Prevention (DLP)",
    "definition": "A set of tools and policies designed to ensure that sensitive or confidential data is not lost, misused, or accessed by unauthorized users.",
    "example": "Software that automatically blocks an employee from emailing a spreadsheet containing social security numbers to a personal Gmail account."
  },
  "Worm?": {
    "category": "Threats & Attacks",
    "title": "Worm",
    "definition": "A standalone form of malware that autonomously replicates across local networks or the internet without requiring human interaction or a host program.",
    "example": "An infected laptop connects to an office Wi-Fi network, allowing malicious code to automatically spread to every connected computer on that network."
  },
  "Vulnerability Assessment?": {
    "category": "Technical Concepts & Jargon",
    "title": "Vulnerability Assessment",
    "definition": "An automated or systematic review of security weaknesses within an information system to evaluate potential risks and prioritize fixes.",
    "example": "Running a monthly software tool across all company servers to detect outdated software components that need updating."
  },
  "API?": {
    "category": "Technical Concepts & Jargon",
    "title": "API (Application Programming Interface)",
    "definition": "A set of rules and protocols that allow different software applications to communicate and exchange data securely behind the scenes.",
    "example": "A flight booking site using an API to instantly pull live ticket prices and flight schedules directly from an airline's database."
  },
  "Server?": {
    "category": "Technical Concepts & Jargon",
    "title": "Server",
    "definition": "A dedicated network computer or system configured to store, process, and manage centralized data, services, or applications for connected clients.",
    "example": "Streaming services using central servers to store movie files and send them to your TV whenever you click play."
  },
  "Network Segmentation?": {
    "category": "Technical Concepts & Jargon",
    "title": "Network Segmentation",
    "definition": "The security practice of dividing a larger network into smaller, isolated sub-networks to control traffic flow and prevent threats from spreading horizontally.",
    "example": "Separating credit card payment processing equipment from standard office desktop computers to contain potential security issues."
  },
  "Threat Hunting?": {
    "category": "Technical Concepts & Jargon",
    "title": "Threat Hunting",
    "definition": "The proactive, human-led practice of searching through networks to detect hidden cyber threats that have bypassed automated security controls.",
    "example": "A security analyst digging through system logs manually to investigate suspicious background traffic patterns that didn't trigger standard alarms."
  },
  "Ransomware-as-a-Service?": {
    "category": "Technical Concepts & Jargon",
    "title": "Ransomware-as-a-Service (RaaS)",
    "definition": "A business model where professional hackers rent out pre-made ransomware tools to lower-level criminals in exchange for a cut of the ransom money.",
    "example": "An inexperienced scammer subscribing to a dark web platform that provides the locking software and ransom payment page, paying a 20% commission to the developer."
  },
  "VLAN?": {
    "category": "Technical Concepts & Jargon",
    "title": "Virtual Local Area Network (VLAN)",
    "definition": "A logical subgrouping of computers on a physical network that isolates traffic between different departments or device types for better security.",
    "example": "Placing guest Wi-Fi users on a separate virtual network segment so they cannot communicate with or access internal company servers."
  },
  "Intrusion Detection?": {
    "category": "Technical Concepts & Jargon",
    "title": "Intrusion Detection System (IDS)",
    "definition": "A security monitoring tool that analyzes network traffic for signs of suspicious activity, policy violations, or known cyber threats and alerts administrators.",
    "example": "A monitoring program sending an immediate flag to IT staff when it detects an unusually large volume of data leaving an internal database at 2 AM."
  },
  "Smishing & Vishing?": {
    "category": "Technical Concepts & Jargon",
    "title": "Smishing & Vishing",
    "definition": "Specialized variants of phishing attacks conducted via SMS text messages (Smishing) or telephone voice calls (Vishing).",
    "example": [
      {
        "label": "Smishing",
        "text": "A text message claiming a package delivery failed, with a link to update your address and credit card details."
      },
      {
        "label": "Vishing",
        "text": "A call claiming your bank account is frozen, asking you to read out your account details to unlock it."
      }
    ]
  },
  "Decryption?": {
    "category": "Security Tools & Defenses",
    "title": "Decryption",
    "definition": "The computational process of converting encrypted, unreadable cipher text back into its original, legible plain text using an authorized cryptographic key.",
    "example": "Your email app using your private security key to translate an incoming encrypted attachment back into a readable file."
  },
  "Intrusion Prevention?": {
    "category": "Technical Concepts & Jargon",
    "title": "Intrusion Prevention System (IPS)",
    "definition": "A network security tool that continuously monitors network traffic to actively block or prevent detected threat activity in real time.",
    "example": "An automated network gateway that detects a known malware signature attempting to enter an office network and immediately severs the connection."
  },
  "VPN Tunnel?": {
    "category": "Technical Concepts & Jargon",
    "title": "VPN Tunnel",
    "definition": "An encrypted digital channel established through a public network that encapsulates transmitted data packets to protect them from external inspection or modification.",
    "example": "Routing your web connection through an encrypted pathway so your internet provider or local network admins can't see what sites you're visiting."
  },
  "Air Gapping?": {
    "category": "Technical Concepts & Jargon",
    "title": "Air Gapping",
    "definition": "Disconnecting a high-security computer or network entirely from the internet and local networks to make remote hacking physically impossible.",
    "example": "A nuclear power plant running its core control computers on a isolated network with no Wi-Fi, internet connection, or external cables."
  },
  "Least Privilege?": {
    "category": "Technical Concepts & Jargon",
    "title": "Principle of Least Privilege (PoLP)",
    "definition": "An information security rule dictating that users, accounts, and computing processes should only be granted the absolute minimum access rights needed to perform their tasks.",
    "example": "Giving an intern access only to the specific project folders they need, rather than the company's entire database."
  },
  "Water Hole Attack?": {
    "category": "Technical Concepts & Jargon",
    "title": "Water Hole Attack",
    "definition": "A targeted attack where hackers infect a specific website that a particular group of people frequently visits, waiting for targets to visit naturally.",
    "example": "Hackers infecting a popular industry discussion forum used by automotive engineers so they can infect the laptops of anyone reading the forum posts."
  }
};

export const DICTIONARY_LABELS: ChipLabels = {
  "def": "Definition in Plain English",
  "eg": "Real Life Example",
  "moreHref": "/#learn",
  "moreText": "Get the full cyber dictionary, free"
};
