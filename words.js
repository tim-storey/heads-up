// Built-in categories. To add one, copy a block, give it a new id, and put one word per line.
const deck = (id, emoji, name, words) =>
  ({ id, emoji, name, words: words.split('\n').map(w => w.trim()).filter(Boolean) });

export const DECKS = [
deck('animals', '🦒', 'Animals', `
Elephant
Giraffe
Penguin
Kangaroo
Octopus
Sloth
Flamingo
Hedgehog
Crocodile
Dolphin
Gorilla
Hamster
Peacock
Raccoon
Skunk
Beaver
Moose
Polar bear
Shark
Jellyfish
Snail
Butterfly
Mosquito
Owl
Woodpecker
Chameleon
Rattlesnake
Tortoise
Cheetah
Zebra
Hippopotamus
Rhinoceros
Camel
Llama
Goat
Rooster
Turkey
Pig
Squirrel
Bat
Lobster
Crab
Seahorse
Walrus
Otter
Porcupine
Koala
Panda
Wolf
Ostrich
Parrot
Bumblebee
Spider
Frog
`),

deck('food', '🍕', 'Food & Drink', `
Pizza
Spaghetti
Sushi
Taco
Hamburger
Hot dog
Pancakes
Waffles
Bacon
Scrambled eggs
Grilled cheese
Poutine
Popcorn
Pretzel
Doughnut
Ice cream
Cotton candy
Birthday cake
Apple pie
Chocolate chip cookie
Marshmallow
Peanut butter
Maple syrup
Ketchup
Mustard
Hot sauce
Garlic
Onion
Broccoli
Corn on the cob
Mashed potatoes
French fries
Avocado
Banana
Pineapple
Watermelon
Strawberry
Coconut
Lemon
Cheese
Yogurt
Oatmeal
Chicken wings
Lasagna
Meatballs
Dumplings
Curry
Soup
Salad
Bagel
Croissant
Coffee
Milkshake
Champagne
Lemonade
Bubble tea
`),

deck('movies', '🎬', 'Movies', `
Titanic
Jaws
Star Wars
The Lion King
Frozen
Toy Story
Finding Nemo
Shrek
Jurassic Park
The Matrix
Back to the Future
Ghostbusters
E.T.
Home Alone
Elf
Die Hard
Rocky
Top Gun
Grease
Dirty Dancing
Forrest Gump
The Godfather
The Wizard of Oz
Mary Poppins
The Sound of Music
Harry Potter
The Lord of the Rings
Pirates of the Caribbean
Indiana Jones
The Hunger Games
Twilight
Mean Girls
Legally Blonde
Clueless
The Princess Bride
Avatar
Black Panther
Spider-Man
Batman
Superman
The Incredibles
Up
Ratatouille
Moana
Aladdin
Beauty and the Beast
Gladiator
Inception
Barbie
Oppenheimer
Napoleon Dynamite
Mrs. Doubtfire
Men in Black
King Kong
Psycho
The Shining
`),

deck('actions', '🎭', 'Act It Out', `
Brushing your teeth
Riding a horse
Swimming
Skiing
Bowling
Fishing
Juggling
Playing guitar
Playing drums
Conducting an orchestra
Changing a diaper
Walking a dog
Milking a cow
Flying a kite
Rowing a boat
Lifting weights
Doing yoga
Skipping rope
Hula hooping
Building a snowman
Shovelling snow
Mowing the lawn
Washing a car
Changing a tire
Taking a selfie
Putting on makeup
Shaving
Blow drying your hair
Making a bed
Doing laundry
Ironing
Vacuuming
Cracking an egg
Flipping a pancake
Eating spaghetti
Opening a jar
Sneezing
Snoring
Sleepwalking
Tiptoeing
Moonwalking
Robot dance
Ballet
Sword fight
Arm wrestling
Boxing
Surfing
Skydiving
Rock climbing
Parallel parking
Threading a needle
Walking a tightrope
Proposing marriage
Swatting a fly
Stepping on LEGO
`),

deck('house', '🛋️', 'Around the House', `
Toaster
Microwave
Dishwasher
Refrigerator
Blender
Can opener
Corkscrew
Spatula
Frying pan
Rolling pin
Cutting board
Garbage can
Paper towel
Dish soap
Sponge
Vacuum cleaner
Broom
Mop
Laundry basket
Ironing board
Clothes hanger
Washing machine
Toilet paper
Plunger
Shower curtain
Bathtub
Toothbrush
Hair dryer
Mirror
Towel
Pillow
Blanket
Mattress
Alarm clock
Lamp
Light bulb
Candle
Couch
Rocking chair
Coffee table
Bookshelf
Remote control
Television
Doorbell
Doorknob
Welcome mat
Staircase
Fireplace
Ceiling fan
Smoke detector
Thermostat
Extension cord
Screwdriver
Hammer
Duct tape
Ladder
Junk drawer
`),

deck('jobs', '👩‍🚒', 'Jobs', `
Firefighter
Police officer
Doctor
Nurse
Dentist
Teacher
Librarian
Chef
Waiter
Bartender
Barista
Baker
Butcher
Farmer
Fisherman
Lumberjack
Plumber
Electrician
Carpenter
Mechanic
Truck driver
Taxi driver
Pilot
Flight attendant
Astronaut
Scientist
Archaeologist
Veterinarian
Zookeeper
Lifeguard
Personal trainer
Referee
Hairdresser
Tattoo artist
Fashion designer
Model
Photographer
Actor
Stand-up comedian
Magician
Clown
DJ
Opera singer
Ballerina
Lawyer
Judge
Accountant
Real estate agent
Telemarketer
Mail carrier
Garbage collector
Security guard
Spy
Detective
Prime minister
Weather forecaster
Dog walker
Babysitter
`),

deck('places', '🗺️', 'Places', `
Paris
London
New York City
Las Vegas
Hollywood
Tokyo
Rome
Venice
Sydney
Toronto
Vancouver
Niagara Falls
Eiffel Tower
Statue of Liberty
Great Wall of China
Pyramids of Egypt
Mount Everest
Grand Canyon
Amazon rainforest
Sahara Desert
North Pole
Antarctica
Hawaii
Iceland
Ireland
Mexico
Brazil
India
Australia
Disneyland
Stonehenge
Taj Mahal
Leaning Tower of Pisa
Big Ben
Golden Gate Bridge
The White House
Mount Rushmore
Bermuda Triangle
The moon
Airport
Hospital
Library
Movie theatre
Grocery store
Gas station
Beach
Campground
Zoo
Aquarium
Amusement park
Haunted house
Casino
Dentist's office
Gym
Bowling alley
`),

deck('sports', '🏒', 'Sports & Games', `
Hockey
Baseball
Basketball
Soccer
Football
Lacrosse
Curling
Golf
Tennis
Badminton
Ping pong
Volleyball
Beach volleyball
Rugby
Cricket
Gymnastics
Figure skating
Speed skating
Bobsled
Snowboarding
Ski jumping
Synchronized swimming
Diving
Water polo
Marathon
Hurdles
Pole vault
Javelin
Archery
Fencing
Judo
Karate
Sumo wrestling
Boxing
Darts
Billiards
Dodgeball
Tug of war
Hide and seek
Tag
Hopscotch
Musical chairs
Twister
Monopoly
Scrabble
Chess
Checkers
Jenga
Clue
Operation
Hungry Hungry Hippos
Poker
Go Fish
Bingo
Charades
Pictionary
Tetris
Pac-Man
Super Mario
Minecraft
`),

deck('tv80s', '📺', '80s TV Shows', `
The A-Team
ALF
Alice
Benson
Cagney & Lacey
Charles in Charge
Cheers
CHiPs
The Cosby Show
Dallas
Degrassi Junior High
Designing Women
Diff'rent Strokes
Doogie Howser M.D.
The Dukes of Hazzard
Dynasty
The Facts of Life
Falcon Crest
Fame
Family Ties
Fantasy Island
Fraggle Rock
Full House
Gimme a Break!
The Golden Girls
The Greatest American Hero
Growing Pains
Happy Days
Hart to Hart
He-Man and the Masters of the Universe
Highway to Heaven
Hill Street Blues
The Incredible Hulk
Inspector Gadget
The Jeffersons
Knight Rider
Knots Landing
L.A. Law
Laverne & Shirley
The Littlest Hobo
The Love Boat
MacGyver
Magnum P.I.
Married... with Children
M*A*S*H
Matlock
Miami Vice
Moonlighting
Mork & Mindy
Mr. Belvedere
Mr. Dressup
Murder She Wrote
Murphy Brown
Newhart
Night Court
Pee-wee's Playhouse
Perfect Strangers
Punky Brewster
Quantum Leap
Remington Steele
Roseanne
Saved by the Bell
SCTV
Seinfeld
The Simpsons
Silver Spoons
The Smurfs
St. Elsewhere
Star Trek: The Next Generation
T.J. Hooker
Taxi
Teenage Mutant Ninja Turtles
Three's Company
ThunderCats
The Transformers
21 Jump Street
Webster
Who's the Boss?
WKRP in Cincinnati
The Wonder Years
You Can't Do That on Television
`),

deck('canadians', '🍁', 'Famous Canadians', `
Terry Fox
Wayne Gretzky
Celine Dion
Drake
Justin Bieber
Shania Twain
Ryan Reynolds
Ryan Gosling
Jim Carrey
Mike Myers
Keanu Reeves
Alex Trebek
William Shatner
Margaret Atwood
Leonard Cohen
Neil Young
Joni Mitchell
Bryan Adams
Avril Lavigne
Alanis Morissette
Michael Bublé
The Weeknd
Sidney Crosby
Bobby Orr
Gordie Howe
Mario Lemieux
Connor McDavid
Tim Horton
Don Cherry
Ron MacLean
John Candy
Dan Aykroyd
Catherine O'Hara
Eugene Levy
Dan Levy
Martin Short
Rick Moranis
Seth Rogen
Norm Macdonald
Howie Mandel
Rick Mercer
Rachel McAdams
Sandra Oh
Elliot Page
Simu Liu
Nathan Fillion
Pamela Anderson
Michael J. Fox
Leslie Nielsen
Christopher Plummer
Donald Sutherland
Kiefer Sutherland
James Cameron
Pierre Trudeau
Justin Trudeau
John A. Macdonald
Lester B. Pearson
Tommy Douglas
Louis Riel
Laura Secord
Viola Desmond
Nellie McClung
Frederick Banting
Chris Hadfield
Roberta Bondar
David Suzuki
Emily Carr
Lucy Maud Montgomery
Gordon Lightfoot
Anne Murray
Stompin' Tom Connors
Gord Downie
Geddy Lee
k.d. lang
Sarah McLachlan
Nelly Furtado
Carly Rae Jepsen
Deadmau5
Chad Kroeger
Donovan Bailey
Steve Nash
Christine Sinclair
Bianca Andreescu
Tessa Virtue
Bret Hart
Georges St-Pierre
`),

deck('xmas', '🎄', 'Christmas Songs', `
Jingle Bells
Silent Night
Deck the Halls
Joy to the World
O Holy Night
The First Noel
Away in a Manger
O Christmas Tree
O Come All Ye Faithful
Hark! The Herald Angels Sing
God Rest Ye Merry Gentlemen
We Three Kings
Good King Wenceslas
What Child Is This?
Do You Hear What I Hear?
The Little Drummer Boy
Carol of the Bells
The Twelve Days of Christmas
We Wish You a Merry Christmas
Angels We Have Heard on High
Up on the Housetop
Jolly Old Saint Nicholas
Rudolph the Red-Nosed Reindeer
Frosty the Snowman
Santa Claus Is Comin' to Town
Here Comes Santa Claus
Jingle Bell Rock
Rockin' Around the Christmas Tree
A Holly Jolly Christmas
Winter Wonderland
Let It Snow!
Sleigh Ride
White Christmas
Blue Christmas
Silver Bells
The Christmas Song
I'll Be Home for Christmas
Have Yourself a Merry Little Christmas
It's Beginning to Look a Lot Like Christmas
It's the Most Wonderful Time of the Year
Baby, It's Cold Outside
Santa Baby
Feliz Navidad
Mele Kalikimaka
Last Christmas
All I Want for Christmas Is You
Wonderful Christmastime
Happy Xmas (War Is Over)
Do They Know It's Christmas?
Christmas (Baby Please Come Home)
Run Rudolph Run
Little Saint Nick
Grandma Got Run Over by a Reindeer
I Saw Mommy Kissing Santa Claus
All I Want for Christmas Is My Two Front Teeth
I Want a Hippopotamus for Christmas
You're a Mean One, Mr. Grinch
The Chipmunk Song
Fairytale of New York
Christmas Wrapping
Driving Home for Christmas
Underneath the Tree
Mistletoe
Mary, Did You Know?
`),

deck('companies', '🏢', 'Popular Companies', `
Apple
Google
Microsoft
Amazon
Facebook
Netflix
Disney
YouTube
Spotify
Uber
Airbnb
PayPal
eBay
TikTok
Samsung
Sony
Nintendo
LEGO
Mattel
Hasbro
Nike
Adidas
Lululemon
Gap
Levi's
H&M
Zara
Gucci
Rolex
IKEA
Walmart
Costco
Canadian Tire
Home Depot
Best Buy
Sephora
Tim Hortons
Starbucks
McDonald's
Burger King
Wendy's
KFC
Subway
Taco Bell
Pizza Hut
Domino's
Dairy Queen
Coca-Cola
Pepsi
Red Bull
Heinz
Kellogg's
Nestlé
Hershey
Toyota
Honda
Ford
Tesla
BMW
Ferrari
Volkswagen
Harley-Davidson
Air Canada
WestJet
FedEx
UPS
Visa
Mastercard
Shell
Petro-Canada
Rogers
Shopify
BlackBerry
Gillette
Colgate
Crayola
Dyson
Tupperware
`),

deck('tvanimals', '🐾', 'TV Animal Characters', `
Scooby-Doo
Scrappy-Doo
Snoopy
Woodstock
Garfield
Odie
Bugs Bunny
Daffy Duck
Porky Pig
Tweety
Sylvester
Road Runner
Wile E. Coyote
Foghorn Leghorn
Pepé Le Pew
Speedy Gonzales
Tasmanian Devil
Tom and Jerry
Droopy
Yogi Bear
Boo-Boo Bear
Huckleberry Hound
Top Cat
Pink Panther
Rocky and Bullwinkle
Woody Woodpecker
Dino from The Flintstones
Astro from The Jetsons
Mickey Mouse
Goofy
Donald Duck
Scrooge McDuck
Darkwing Duck
Winnie the Pooh
Tigger
Eeyore
Kermit the Frog
Miss Piggy
Fozzie Bear
Big Bird
Arthur the Aardvark
Franklin the Turtle
Clifford the Big Red Dog
Blue from Blue's Clues
Peppa Pig
Bluey
Bingo from Bluey
Chase from PAW Patrol
Swiper the Fox
Boots from Dora the Explorer
Barney the Dinosaur
Lassie
Mister Ed
Flipper
The Littlest Hobo
Wishbone
Brian Griffin
Santa's Little Helper
BoJack Horseman
Perry the Platypus
Courage the Cowardly Dog
Ren and Stimpy
CatDog
Rocko the Wallaby
Squidward
Gary the Snail
Sandy Cheeks
Salem the Cat
Pikachu
Appa the Sky Bison
Splinter
Inspector Gadget's dog Brain
Gromit
Paddington Bear
Pinky and the Brain
Sonic the Hedgehog
`),

deck('apps', '📱', 'Phone Apps', `
Instagram
TikTok
Snapchat
Facebook
Messenger
WhatsApp
YouTube
Netflix
Spotify
Discord
Reddit
Pinterest
LinkedIn
Tinder
Bumble
Hinge
BeReal
Threads
Twitch
Telegram
Zoom
FaceTime
Google Maps
Waze
Uber
Uber Eats
DoorDash
SkipTheDishes
Airbnb
Shazam
Duolingo
Strava
Calm
ChatGPT
Siri
Venmo
PayPal
Apple Pay
Amazon
eBay
Etsy
Temu
Kijiji
Yelp
Candy Crush
Angry Birds
Pokémon GO
Wordle
Among Us
Clash of Clans
Fruit Ninja
Flappy Bird
Subway Surfers
Temple Run
Words with Friends
Roblox
Calculator
Flashlight
Camera
Calendar
Alarm clock
Weather
Voicemail
App Store
Find My iPhone
`),

deck('xmasmovies', '🎅', 'Christmas Movies', `
Home Alone
Home Alone 2: Lost in New York
Elf
Die Hard
The Santa Clause
A Christmas Story
National Lampoon's Christmas Vacation
It's a Wonderful Life
Miracle on 34th Street
White Christmas
Holiday Inn
How the Grinch Stole Christmas
A Charlie Brown Christmas
Rudolph the Red-Nosed Reindeer
Frosty the Snowman
Santa Claus Is Comin' to Town
The Year Without a Santa Claus
The Polar Express
The Nightmare Before Christmas
The Muppet Christmas Carol
Mickey's Christmas Carol
A Christmas Carol
Scrooged
Gremlins
Jingle All the Way
Love Actually
The Holiday
Bad Santa
Fred Claus
Four Christmases
Christmas with the Kranks
Deck the Halls
Jack Frost
Ernest Saves Christmas
The Family Stone
Arthur Christmas
Klaus
Krampus
Violent Night
Red One
Black Christmas
Last Christmas
The Christmas Chronicles
The Princess Switch
A Christmas Prince
Hot Frosty
Falling for Christmas
Happiest Season
Office Christmas Party
A Bad Moms Christmas
Noelle
Spirited
Prancer
The Holdovers
The Snowman
`),

// notInMix keeps a category out of Mix of Everything.
{ notInMix: true, ...deck('cancelled', '🚫', 'Cancelled Celebrities', `
Kanye West
Mel Gibson
Will Smith
Ellen DeGeneres
J.K. Rowling
Roseanne Barr
Harvey Weinstein
Bill Cosby
R. Kelly
Diddy
Kevin Spacey
Louis C.K.
Logan Paul
James Charles
Jeffree Star
Shane Dawson
PewDiePie
Colleen Ballinger
Paula Deen
Martha Stewart
Tiger Woods
Lance Armstrong
O.J. Simpson
Pete Rose
Tonya Harding
Don Cherry
Jian Ghomeshi
Buffy Sainte-Marie
Johnny Depp
Amber Heard
Armie Hammer
Shia LaBeouf
Ezra Miller
Jonathan Majors
Chris Brown
Morgan Wallen
Lizzo
Doja Cat
Marilyn Manson
Michael Jackson
Milli Vanilli
Gina Carano
Dave Chappelle
Joe Rogan
Russell Brand
Elon Musk
Andrew Tate
Jared Fogle
Lori Loughlin
Elizabeth Holmes
Sam Bankman-Fried
Martin Shkreli
Prince Andrew
Charlie Sheen
Hulk Hogan
Michael Richards
Matt Lauer
Piers Morgan
Megyn Kelly
Tucker Carlson
Chrissy Teigen
Woody Allen
Roman Polanski
Kyrie Irving
Bill Clinton
Richard Nixon
`) },

deck('villains', '😈', 'Cartoon Villains', `
The Joker
Scar
Ursula
Jafar
Maleficent
Cruella de Vil
Captain Hook
Gaston
Hades
The Evil Queen
The Queen of Hearts
Lady Tremaine
Mother Gothel
Dr. Facilier
Shere Khan
Yzma
Governor Ratcliffe
Prince Hans
Lord Farquaad
Shrek's Fairy Godmother
Syndrome
Lotso
Sid from Toy Story
Randall from Monsters Inc.
Megamind
Gru
Vector
Mr. Burns
Sideshow Bob
Plankton
Dr. Doofenshmirtz
Team Rocket
Mojo Jojo
HIM from The Powerpuff Girls
Skeletor
Megatron
Starscream
Shredder
Krang
Cobra Commander
Mumm-Ra
Gargamel
Dr. Claw
Dick Dastardly
Muttley
Boris and Natasha
Elmer Fudd
Yosemite Sam
Marvin the Martian
Wile E. Coyote
Bluto
The Grinch
Oogie Boogie
Shego
Dr. Drakken
Fire Lord Ozai
Azula
Frieza
Eric Cartman
Stewie Griffin
Bill Cipher
Lex Luthor
Harley Quinn
Swiper
Angelica Pickles
`),

deck('fortnite', '🎮', 'Fortnite Characters', `
Peely
Jonesy
Fishstick
Midas
Meowscles
Drift
Raven
Cuddle Team Leader
Brite Bomber
Skull Trooper
Black Knight
The Ice King
John Wick
Thanos
Iron Man
Thor
Wolverine
Deadpool
Spider-Man
Captain America
Black Panther
Black Widow
Star-Lord
Venom
Doctor Strange
Doctor Doom
Batman
The Joker
Harley Quinn
Catwoman
Superman
Aquaman
Wonder Woman
The Flash
The Mandalorian
Grogu
Darth Vader
Rey
Kylo Ren
Luke Skywalker
Princess Leia
Han Solo
Boba Fett
Obi-Wan Kenobi
Stormtrooper
Master Chief
Kratos
Lara Croft
Ryu
Chun-Li
Geralt of Rivia
Goku
Vegeta
Naruto
Rick Sanchez
Morty
Peter Griffin
Bender
Optimus Prime
Megatron
Ninja Turtles
Shredder
Xenomorph
Predator
The Terminator
Indiana Jones
Michael Myers
Jack Skellington
Godzilla
Snoop Dogg
Eminem
Ariana Grande
Travis Scott
Marshmello
LeBron James
Neymar
The Foundation
John Cena
Billie Eilish
Lady Gaga
Hatsune Miku
Jinx
Cruella de Vil
Captain Hook
Maleficent
`),

deck('superheroes', '🦸', 'Superheroes', `
Superman
Batman
Robin
Wonder Woman
The Flash
Aquaman
Green Lantern
Green Arrow
Cyborg
Batgirl
Supergirl
Shazam
Martian Manhunter
Nightwing
Blue Beetle
Catwoman
Swamp Thing
Raven
Starfire
Beast Boy
Spider-Man
Iron Man
Captain America
Thor
The Hulk
She-Hulk
Black Widow
Hawkeye
Black Panther
Doctor Strange
Scarlet Witch
Vision
Ant-Man
The Wasp
Captain Marvel
Ms. Marvel
Falcon
Winter Soldier
War Machine
Star-Lord
Gamora
Drax
Rocket Raccoon
Groot
Wolverine
Professor X
Cyclops
Storm
Jean Grey
Rogue
Gambit
Nightcrawler
Beast
Iceman
Deadpool
Daredevil
Luke Cage
Jessica Jones
The Punisher
Ghost Rider
Moon Knight
Silver Surfer
Mr. Fantastic
Invisible Woman
The Human Torch
The Thing
Blade
Shang-Chi
Hellboy
Spawn
The Tick
Kick-Ass
Mr. Incredible
Elastigirl
Frozone
Captain Underpants
Homelander
Invincible
The Green Hornet
`),

deck('onehit', '🎤', 'One-Hit Wonders', `
Macarena
Who Let the Dogs Out
Ice Ice Baby
Tainted Love
Come On Eileen
Take On Me
99 Luftballons
I'm Too Sexy
Baby Got Back
Achy Breaky Heart
Mambo No. 5
Tubthumping
Blue (Da Ba Dee)
Barbie Girl
Rico Suave
Informer
Butterfly
Teenage Dirtbag
Stacy's Mom
Bad Day
Gangnam Style
What Does the Fox Say?
Harlem Shake
Friday
Somebody That I Used to Know
Video Killed the Radio Star
My Sharona
Turning Japanese
The Safety Dance
Don't Worry, Be Happy
Spirit in the Sky
In-A-Gadda-Da-Vida
Kung Fu Fighting
Play That Funky Music
Funkytown
Ring My Bell
Pop Muzik
Mickey
Whip It
Cars
867-5309/Jenny
Somebody's Watching Me
I'm Gonna Be (500 Miles)
Groove Is in the Heart
Jump Around
Whoomp! (There It Is)
Cotton Eye Joe
How Bizarre
Lovefool
Bitter Sweet Symphony
Closing Time
Sex and Candy
Steal My Sunshine
You Get What You Give
Breakfast at Tiffany's
Because I Got High
The Ketchup Song
Crazy Frog
Chocolate Rain
Cha Cha Slide
Monster Mash
Afternoon Delight
Convoy
Disco Duck
It's Raining Men
Rock Me Amadeus
Black Betty
Seasons in the Sun
Sugar, Sugar
No Rain
MMMBop
Rude
`),

deck('corporate', '💼', 'Corporate Nonsense', `
Circle back
Synergy
Touch base
Low-hanging fruit
Move the needle
Think outside the box
Deep dive
Bandwidth
Take this offline
Per my last email
Reply all
You're on mute
This could have been an email
Mandatory fun
Pizza party instead of a raise
Team-building exercise
Trust fall
Icebreaker
We're a family here
Casual Friday
Return to office
Open-concept office
Hot desking
Standing desk
Quiet quitting
Restructuring
Rightsizing
Golden parachute
Unpaid intern
Performance review
Exit interview
Human Resources
Mission statement
Core values
Thought leader
Growth mindset
Paradigm shift
Disruptor
Pivot
Best practices
Stakeholders
Deliverables
Action items
KPIs
ROI
Q4
PowerPoint
Pie chart
Spreadsheet
Whiteboard session
Boil the ocean
Drink the Kool-Aid
Put a pin in it
Run it up the flagpole
Get your ducks in a row
Hit the ground running
Give 110 percent
Work hard, play hard
Win-win
Blue-sky thinking
Herding cats
Wear many hats
Fast-paced environment
Competitive salary
Unlimited vacation
Work-life balance
Wellness webinar
Password expired
Printer jam
Stolen lunch
Water cooler gossip
Out of office
Hope this email finds you well
Let's unpack that
AI-powered
`),

];
