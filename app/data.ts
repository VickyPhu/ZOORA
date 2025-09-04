type ActivitySlots = {
	morning?: string;
	afternoon?: string;
	evening?: string;
};
export interface AnimalsInfo {
	id: string;
	title: string;
	description: string;
	content: { title: string; text: string }[];
	imageUrl: string;
	activities: ActivitySlots;
}

export const mockedInfo: AnimalsInfo[] = [
	{
		id: "1",
		title: "Penguins",
		description: "Flightless birds perfectly adapted to aquatic life",
		content: [
			{ title: "Fun facts", text: "" },
			{
				title: "Exceptional Divers",
				text: "Some, like the Gentoo penguin, reach speeds up to 22 mph.",
			},
			{
				title: "Social Creatures",
				text: "They live in large colonies with strong social bonds.",
			},
			{
				title: "Dedicated Parents",
				text: "Both males and females share egg incubation and feeding duties.",
			},
			{
				title: "Lifespan",
				text: "Wild penguins usually live 15–20 years.",
			},
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2024/05/09/22/54/penguin-8751952_1280.jpg",
		activities: {
			morning: "Penguins are diving and catching fish 🐟",
			afternoon: "Penguins are socializing in the colony 🐧",
			evening: "Penguins are resting after a long day 🌙",
		},
	},
	{
		id: "2",
		title: "Tigers",
		description: "The largest cats in the world with unique stripe patterns",
		content: [
			{ title: "Fun facts", text: "" },
			{
				title: "Unique Stripes",
				text: "Each tiger has a stripe pattern as unique as a human fingerprint.",
			},
			{
				title: "Powerful Swimmers",
				text: "Tigers love water and are excellent swimmers.",
			},
			{
				title: "Loud Roar",
				text: "A tiger's roar can be heard up to 3 km away.",
			},
			{
				title: "Conservation",
				text: "Sadly, fewer than 4,000 remain in the wild.",
			},
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2022/05/04/12/17/bengal-tiger-7173836_1280.jpg",
		activities: {
			morning: "Tigers are patrolling their territory 🐾",
			afternoon: "Tigers are resting in the shade 😴",
			evening: "Tigers are hunting for prey 🦌",
		},
	},
	{
		id: "3",
		title: "Pandas",
		description: "Beloved for their black-and-white fur and bamboo diet",
		content: [
			{ title: "Fun facts", text: "" },
			{ title: "Bamboo Diet", text: "99% of their diet is bamboo." },
			{
				title: "Thumb like Wrist Bone",
				text: "Special bone works like a thumb to grip bamboo.",
			},
			{
				title: "Cubs",
				text: "Newborn pandas are tiny, about the size of a stick of butter!",
			},
			{
				title: "Conservation",
				text: "No longer endangered, but still vulnerable.",
			},
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2018/12/05/13/41/panda-3857754_1280.jpg",
		activities: {
			morning: "Pandas are munching on fresh bamboo 🎍",
			afternoon: "Pandas are climbing trees 🐼",
			evening: "Pandas are sleeping peacefully 😴",
		},
	},
	{
		id: "4",
		title: "Alpacas",
		description: "Friendly South American camelids with soft wool",
		content: [
			{ title: "Fun facts", text: "" },
			{ title: "Soft Wool", text: "Alpacas have very soft fleece." },
			{ title: "Social Animals", text: "They live in herds." },
			{ title: "Communicate", text: "They hum to each other." },
			{ title: "Lifespan", text: "Usually 15–20 years." },
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2016/02/10/08/59/alpaca-1191300_1280.jpg",
		activities: {
			afternoon: "Alpacas are socializing with their herd 🦙",
			evening: "Alpacas are resting peacefully 🌙",
		},
	},
	{
		id: "5",
		title: "Bunnies",
		description: "Small mammals with long ears and a love for carrots",
		content: [
			{ title: "Fun facts", text: "" },
			{ title: "Hopping", text: "Bunnies hop to get around." },
			{ title: "Herbivores", text: "They eat mostly plants." },
			{ title: "Digging", text: "Bunnies dig burrows." },
			{ title: "Lifespan", text: "Usually 8–12 years." },
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2016/05/29/12/57/rabbit-1422882_1280.jpg",
		activities: {
			morning: "Bunnies are nibbling on fresh grass 🥬",
			evening: "Bunnies are resting in their burrows 🌙",
		},
	},
	{
		id: "6",
		title: "Koalas",
		description: "Marsupials from Australia that love eucalyptus leaves",
		content: [
			{ title: "Fun facts", text: "" },
			{ title: "Sleepy", text: "Koalas sleep up to 18 hours a day." },
			{
				title: "Eucalyptus",
				text: "Their diet consists mainly of eucalyptus leaves.",
			},
			{ title: "Climbing", text: "Excellent climbers." },
			{ title: "Lifespan", text: "Usually 10–15 years." },
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2022/10/24/17/03/koala-7543922_1280.jpg",
		activities: {
			morning: "Koalas are slowly climbing trees 🌳",
			afternoon: "Koalas are munching on eucalyptus leaves 🍃",
		},
	},
	{
		id: "7",
		title: "Seal",
		description: "Marine mammals known for their playful behavior",
		content: [
			{
				title: "Fun facts",
				text: "Seals can hold their breath underwater for up to 30 minutes.",
			},
			{
				title: "Communication",
				text: "Seals bark and make noises to communicate with each other.",
			},
			{
				title: "Swimming Skills",
				text: "They are excellent swimmers and can reach speeds up to 20 mph.",
			},
			{ title: "Diet", text: "Seals mainly eat fish and squid." },
			{
				title: "Social Life",
				text: "Many species gather in large colonies during breeding season.",
			},
			{
				title: "Lifespan",
				text: "Seals can live 25–30 years depending on species.",
			},
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2019/07/16/16/33/seal-4342224_1280.jpg",
		activities: {
			morning: "Seals are basking on the rocks 🪨",
			afternoon: "Seals are playing in the water 🏊",
			evening: "Seals are resting and napping 💤",
		},
	},
	{
		id: "8",
		title: "Flamingo",
		description: "Long-legged birds famous for their pink feathers",
		content: [
			{
				title: "Fun facts",
				text: "Flamingos get their pink color from the carotenoids in their diet.",
			},
			{
				title: "Standing Tall",
				text: "They can often be seen standing on one leg.",
			},
			{
				title: "Social Birds",
				text: "Flamingos live in large flocks called colonies.",
			},
			{
				title: "Feeding",
				text: "They filter-feed on algae and small crustaceans.",
			},
			{ title: "Flying", text: "Flamingos can fly at speeds up to 35 mph." },
			{ title: "Lifespan", text: "They can live 20–30 years in the wild." },
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2017/08/06/11/26/flamingo-2591522_1280.jpg",
		activities: {
			morning: "Flamingos are feeding in the shallow waters 🦩",
			afternoon: "Flamingos are preening their feathers ✨",
			evening: "Flamingos are resting on one leg 🌙",
		},
	},
	{
		id: "9",
		title: "Lion",
		description: "The king of the jungle with a majestic mane",
		content: [
			{
				title: "Fun facts",
				text: "Lions are the only cats that live in groups called prides.",
			},
			{
				title: "Roaring",
				text: "A lion's roar can be heard up to 5 miles away.",
			},
			{ title: "Hunting", text: "Lions often hunt in teams to catch prey." },
			{
				title: "Sleeping Habits",
				text: "Lions can sleep up to 20 hours a day.",
			},
			{
				title: "Social Life",
				text: "Female lions do most of the hunting while males protect the pride.",
			},
			{ title: "Lifespan", text: "Lions live 10–14 years in the wild." },
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2014/12/12/19/45/lion-565820_1280.jpg",
		activities: {
			morning: "Lions are stretching and yawning 🦁",
			afternoon: "Lions are resting in the shade 🌳",
			evening: "Lions are on the lookout for prey 🌅",
		},
	},
	{
		id: "10",
		title: "Kangaroo",
		description: "Jumping marsupials native to Australia",
		content: [
			{
				title: "Fun facts",
				text: "Kangaroos can jump up to 30 feet in a single leap.",
			},
			{
				title: "Pouch Life",
				text: "Baby kangaroos, called joeys, grow in their mother's pouch.",
			},
			{ title: "Social Animals", text: "They live in groups called mobs." },
			{ title: "Diet", text: "Kangaroos mainly eat grass and shrubs." },
			{
				title: "Strong Legs",
				text: "Their powerful legs help them escape predators.",
			},
			{ title: "Lifespan", text: "Kangaroos can live up to 20 years." },
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2023/03/02/07/02/kangaroo-7824664_1280.jpg",
		activities: {
			morning: "Kangaroos are grazing in the field 🌾",
			afternoon: "Kangaroos are hopping around 🦘",
			evening: "Kangaroos are resting in the shade 🌙",
		},
	},
	{
		id: "11",
		title: "Baby Chicks",
		description: "Adorable young birds that are fluffy and tiny",
		content: [
			{ title: "Fun facts", text: "Chicks are born with soft down feathers." },
			{
				title: "Imprinting",
				text: "They recognize their mother shortly after hatching.",
			},
			{ title: "Diet", text: "Baby chicks eat grains and small insects." },
			{
				title: "Rapid Growth",
				text: "They grow quickly and start walking within a day.",
			},
			{
				title: "Social Creatures",
				text: "Chicks like to stay close to each other.",
			},
			{ title: "Lifespan", text: "Chickens can live up to 10 years." },
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2020/04/07/17/01/chicks-5014152_1280.jpg",
		activities: {
			morning: "Chicks are pecking at seeds 🌱",
			afternoon: "Chicks are resting under their mother 🐥",
			evening: "Chicks are sleeping peacefully 🌙",
		},
	},
	{
		id: "12",
		title: "Red Pandas",
		description: "Small, tree-dwelling mammals with reddish fur",
		content: [
			{ title: "Fun facts", text: "Red pandas are excellent climbers." },
			{ title: "Diet", text: "They mainly eat bamboo and fruits." },
			{ title: "Nocturnal", text: "They are more active at night." },
			{ title: "Solitary", text: "Red pandas are mostly solitary animals." },
			{
				title: "Tail Use",
				text: "Their bushy tails help them balance in trees.",
			},
			{
				title: "Lifespan",
				text: "Red pandas can live 8–10 years in the wild.",
			},
		],
		imageUrl:
			"https://cdn.pixabay.com/photo/2022/02/15/19/39/panda-7015575_1280.jpg",
		activities: {
			morning: "Red pandas are climbing trees 🌳",
			afternoon: "Red pandas are eating bamboo 🎋",
			evening: "Red pandas are resting in their nest 🌙",
		},
	},
];
