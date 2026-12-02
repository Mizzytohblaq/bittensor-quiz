window.QUIZ_DATA = [
  {
    id: 1,
    title: "Bittensor & subnets",
    questions: [
      {
        q: "What is Bittensor?",
        options: ["A blockchain that coordinates and pays for useful work done in subnets", "A single AI chatbot run by one company", "A cloud service for storing photos", "A sidechain that makes Bitcoin payments faster"],
        correct: 0,
        why: "Bittensor's chain, subtensor, records who takes part, measures who is doing good work and pays them in TAO. The work itself happens off-chain, inside subnets."
      },
      {
        q: "How often does the Bittensor chain produce a block?",
        options: ["Every second", "Every 12 seconds", "Every 10 minutes", "Once an hour"],
        correct: 1,
        why: "The subtensor chain produces one block every 12 seconds."
      },
      {
        q: "What is the maximum supply of TAO?",
        options: ["10.5 million", "100 million", "21 million", "There is no limit"],
        correct: 2,
        why: "TAO is capped at 21 million. 10.5 million was the issuance level that triggered the first halving."
      },
      {
        q: "How many rao are in 1 TAO?",
        options: ["1,000", "1,000,000", "21,000,000", "1,000,000,000"],
        correct: 3,
        why: "Rao is TAO's smallest unit: 1 TAO equals one billion rao."
      },
      {
        q: "What triggers a TAO halving?",
        options: ["Total issuance crossing a set threshold", "A fixed date every four years", "A vote by subnet owners", "The TAO price doubling"],
        correct: 0,
        why: "Halvings happen when total issuance crosses thresholds (10.5M, then 15.75M, and so on). Recycled TAO pushes them later, so they aren't tied to a calendar date."
      },
      {
        q: "What did the first TAO halving, in December 2025, change?",
        options: ["It burned half of all TAO in circulation", "It halved the number of subnets", "It cut emission from 1 TAO to 0.5 TAO per block", "It halved every wallet's balance"],
        correct: 2,
        why: "Emission dropped from 1 TAO per block (about 7,200 a day) to 0.5 TAO per block (about 3,600 a day). Nobody's balance changed."
      },
      {
        q: "What is a subnet?",
        options: ["A private chat group for validators", "An independent marketplace that rewards one kind of useful work", "A backup copy of the main chain", "A wallet that holds TAO"],
        correct: 1,
        why: "Each subnet is its own incentive market, identified by a number called its netuid."
      },
      {
        q: "Who decides what counts as good work on a subnet?",
        options: ["The miners, by majority vote", "The subnet's owner, through its incentive mechanism", "Every TAO holder, once per block", "Nobody; rewards are random"],
        correct: 1,
        why: "The subnet's owner, the coldkey that registered it, defines the incentive mechanism and sets the subnet's parameters."
      },
      {
        q: "What is netuid 0?",
        options: ["The newest subnet", "The public test network", "The subnet with the most miners", "The root network, where TAO is staked directly"],
        correct: 3,
        why: "Netuid 0 is the root network. It has no miners and no alpha token; it's where TAO is staked directly."
      },
      {
        q: "By default, how many participants (UIDs) can one subnet hold?",
        options: ["64", "128", "256", "1,024"],
        correct: 2,
        why: "A subnet holds at most 256 participants by default. When it's full, a new registration replaces the lowest-ranked participant whose immunity period is over."
      },
    ]
  },
  {
    id: 2,
    title: "Miners & validators",
    questions: [
      {
        q: "What do miners do on a subnet?",
        options: ["Solve arbitrary puzzles, like Bitcoin miners", "Approve every transaction on the chain", "Produce whatever useful work their subnet asks for", "Write the subnet's rules"],
        correct: 2,
        why: "Miners produce what their subnet's mechanism asks for, such as AI inference, storage or predictions, and are paid by how well it scores."
      },
      {
        q: "What does a miner register on a subnet to take part?",
        options: ["Their seed phrase", "A hotkey", "An email address", "A validator permit"],
        correct: 1,
        why: "A participant registers a hotkey on the subnet, and that hotkey receives a UID."
      },
      {
        q: "Someone registers on a subnet that is already full. What happens?",
        options: ["The registration waits until next year", "The subnet splits in two", "The newest miner is removed", "The lowest-ranked participant past its immunity period is replaced"],
        correct: 3,
        why: "Registering on a full subnet evicts the lowest-ranked participant that is no longer protected by its immunity period."
      },
      {
        q: "Why does a newly registered participant get an immunity period?",
        options: ["So it can't be replaced before it has had time to compete", "So it pays no transaction fees", "So it can skip validation", "So it earns double rewards"],
        correct: 0,
        why: "A freshly registered participant is protected for an immunity period, then competes like everyone else."
      },
      {
        q: "What do validators do?",
        options: ["Produce the work the subnet asks for", "Create new subnets every tempo", "Store everyone's seed phrases", "Score miners by setting weights on chain"],
        correct: 3,
        why: "Validators judge miners. Their weights, counted by their stake, decide how rewards are shared."
      },
      {
        q: "Who gets a validator permit on a subnet?",
        options: ["Whoever registers first", "The participants with the most stake behind them", "Only the subnet owner", "The miners with the best scores"],
        correct: 1,
        why: "Validator permits go to the top participants by stake, recalculated every epoch."
      },
      {
        q: "By default, how many validator permits can one subnet have?",
        options: ["16", "64", "128", "256"],
        correct: 2,
        why: "By default a subnet allows up to 128 validators, chosen by stake."
      },
      {
        q: "Why does a validator's stake matter?",
        options: ["More stake makes its scores count for more in consensus", "Stake lets it create new TAO", "Stake decides which subnet it belongs to", "It doesn't; every validator counts the same"],
        correct: 0,
        why: "Yuma Consensus weighs each validator's scores by its stake."
      },
      {
        q: "By default, what share of a subnet's emissions goes to miners?",
        options: ["18%", "41%", "33%", "50%"],
        correct: 1,
        why: "The default split is 18% to the owner, 41% to miners and 41% to validators and their stakers. Owners can adjust it within limits, but miners always keep at least 33%."
      },
      {
        q: "How can a validator earn more by spotting good miners early?",
        options: ["The subnet owner pays it a bonus", "It can create extra alpha", "It builds bonds with those miners, which pay more once consensus catches up", "It can't; every validator earns the same"],
        correct: 2,
        why: "Validators who recognise good miners early build bonds, and earn more dividends when the rest of consensus catches up."
      },
    ]
  },
  {
    id: 3,
    title: "Alpha & Yuma Consensus",
    questions: [
      {
        q: "What is alpha?",
        options: ["The first version of Bittensor", "Each subnet's own token, paired with TAO in a pool", "A type of hardware wallet", "A validator ranking"],
        correct: 1,
        why: "Every subnet has its own token, alpha, traded against TAO in that subnet's pool."
      },
      {
        q: "Which upgrade, launched in February 2025, gave every subnet its own token?",
        options: ["Dynamic TAO (dTAO)", "The first halving", "Yuma Consensus", "The root network"],
        correct: 0,
        why: "Dynamic TAO launched in February 2025 and introduced a separate alpha token for each subnet."
      },
      {
        q: "What happens when you stake TAO into a subnet?",
        options: ["It's burned forever", "It becomes alpha you can use on any subnet", "It's lent to a miner", "It's swapped for that subnet's alpha at the pool price"],
        correct: 3,
        why: "Staking into a subnet swaps TAO for that subnet's alpha, and unstaking swaps it back."
      },
      {
        q: "Is alpha from one subnet interchangeable with alpha from another?",
        options: ["Yes, all alpha is the same token", "No, each subnet's alpha is separate", "Only on the root network", "Only after a halving"],
        correct: 1,
        why: "Each subnet's alpha trades against TAO in its own pool. Alpha on one subnet is not worth alpha on another."
      },
      {
        q: "What is the maximum supply of each subnet's alpha?",
        options: ["1 million", "Unlimited", "21 million", "Whatever the owner chooses"],
        correct: 2,
        why: "Each subnet's alpha has its own 21 million cap and follows the same halving curve as TAO, counted from the subnet's launch."
      },
      {
        q: "By default, how often does a subnet pay out its emissions?",
        options: ["Every block", "Every 360 blocks, about 72 minutes", "Once a day", "Once a week"],
        correct: 1,
        why: "Emissions build up over each tempo and are paid when the epoch ends. The default tempo is 360 blocks, about 72 minutes."
      },
      {
        q: "What does Yuma Consensus do?",
        options: ["Picks a random winner each block", "Sets the price of TAO", "Approves new subnet owners", "Turns validators' weights, counted by stake, into each participant's share of rewards"],
        correct: 3,
        why: "At each epoch, Yuma Consensus combines every validator's weights, weighted by stake, into each participant's share of emissions."
      },
      {
        q: "A validator scores a miner far higher than the rest of the stake agrees with. What does Yuma Consensus do?",
        options: ["Doubles the miner's reward", "Removes the miner from the subnet", "Clips the score down to the consensus", "Asks the subnet owner to decide"],
        correct: 2,
        why: "Scores above the stake-weighted consensus are clipped, so one validator can't inflate a miner's rewards."
      },
      {
        q: "How is the consensus level for each miner worked out?",
        options: ["As a stake-weighted median of validators' weights", "As the highest score any validator gave", "As the average of the miners' own votes", "As the subnet owner's score alone"],
        correct: 0,
        why: "Consensus is the highest weight that, by default, about half of the active stake supports. Weights above it are clipped."
      },
      {
        q: "If no valid weights exist when an epoch ends, how are emissions shared?",
        options: ["They're burned", "They all go to the subnet owner", "They fall back to stake proportions", "They wait until the next halving"],
        correct: 2,
        why: "With no valid weights, emission falls back to stake proportions, so a subnet without consensus still pays its stakers."
      },
    ]
  },
  {
    id: 4,
    title: "Staking & keys",
    questions: [
      {
        q: "What do you earn by staking TAO to a validator?",
        options: ["A fixed, guaranteed return", "A share of its dividends, minus its take", "Ownership of the subnet", "A validator permit of your own"],
        correct: 1,
        why: "Delegated stake earns a share of the validator's dividends after its take. Rewards vary and are never guaranteed."
      },
      {
        q: "What is a validator's take?",
        options: ["The fee it keeps before paying its stakers", "The TAO it burns each block", "Its share of the owner's cut", "A penalty for bad scores"],
        correct: 0,
        why: "The validator's take is deducted before its delegators are paid."
      },
      {
        q: "Where can you stake TAO directly, without swapping it into alpha?",
        options: ["On any exchange", "On the public testnet", "On the root network, netuid 0", "On a miner's hotkey"],
        correct: 2,
        why: "Netuid 0 is the root network, the pool where TAO is staked directly. Root stake also earns a share of each subnet's dividends."
      },
      {
        q: "Which key signs transfers and staking?",
        options: ["Your coldkey", "Your hotkey", "Either one", "Neither; they don't need signing"],
        correct: 0,
        why: "Transfers and staking are signed with the coldkey. Weights and serving are signed with the hotkey."
      },
      {
        q: "Which key signs a validator's weights?",
        options: ["The coldkey", "The hotkey", "The seed phrase", "The subnet owner's key"],
        correct: 1,
        why: "The hotkey is your working identity on a subnet. It signs weights and serving."
      },
      {
        q: "What can someone do with your leaked hotkey?",
        options: ["Drain all your TAO", "Recover your seed phrase", "Nothing at all", "Submit bad weights and damage that UID's reputation, but not move your TAO"],
        correct: 3,
        why: "A leaked hotkey can't move TAO, but it can submit garbage weights and burn the reputation of its UID."
      },
      {
        q: "How many hotkeys can one wallet (coldkey) have?",
        options: ["Exactly one", "Two", "Many", "None"],
        correct: 2,
        why: "One coldkey can have many hotkeys."
      },
      {
        q: "You lose your seed phrase. Who can recover your wallet?",
        options: ["The Bittensor team", "Nobody", "Your validator", "Any exchange"],
        correct: 1,
        why: "The seed phrase is the only way to recover a wallet. If it's lost, nobody can recover the funds."
      },
      {
        q: "Someone DMs you offering support and asks for your seed phrase. What should you do?",
        options: ["Send it; they're helping", "Send only half of it", "Never share it: nobody legitimate asks for it", "Send it as a hex code instead"],
        correct: 2,
        why: "Nobody legitimate asks for a seed phrase or its hex form. Unsolicited support DMs are scams."
      },
      {
        q: "What does every Bittensor SS58 address start with?",
        options: ["0x", "bc1", "T", "5"],
        correct: 3,
        why: "Every Bittensor SS58 address starts with 5. Transfers can't be undone, so check the whole address, not just its ends."
      },
    ]
  },
];
