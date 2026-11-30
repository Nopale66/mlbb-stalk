window.MLBB_DATA = (() => {
  const ROLE_COLORS = {
    Marksman: 'from-amber-500 to-orange-600',
    Fighter: 'from-rose-500 to-red-700',
    Assassin: 'from-purple-500 to-indigo-700',
    Mage: 'from-sky-500 to-blue-700',
    Tank: 'from-emerald-500 to-teal-700',
    Support: 'from-pink-500 to-rose-600'
  };

  const HEROES = {
    1: { name: 'Miya', role: 'Marksman' },
    2: { name: 'Balmond', role: 'Fighter' },
    3: { name: 'Saber', role: 'Assassin' },
    4: { name: 'Alice', role: 'Mage' },
    5: { name: 'Nana', role: 'Mage' },
    6: { name: 'Tigreal', role: 'Tank' },
    7: { name: 'Alucard', role: 'Fighter' },
    8: { name: 'Karina', role: 'Assassin' },
    9: { name: 'Akai', role: 'Tank' },
    10: { name: 'Franco', role: 'Tank' },
    11: { name: 'Bane', role: 'Fighter' },
    12: { name: 'Bruno', role: 'Marksman' },
    13: { name: 'Clint', role: 'Marksman' },
    14: { name: 'Rafaela', role: 'Support' },
    15: { name: 'Eudora', role: 'Mage' },
    16: { name: 'Zilong', role: 'Fighter' },
    17: { name: 'Fanny', role: 'Assassin' },
    18: { name: 'Layla', role: 'Marksman' },
    19: { name: 'Minotaur', role: 'Tank' },
    20: { name: 'Lolita', role: 'Support' },
    21: { name: 'Hayabusa', role: 'Assassin' },
    22: { name: 'Freya', role: 'Fighter' },
    23: { name: 'Gord', role: 'Mage' },
    24: { name: 'Natalia', role: 'Assassin' },
    25: { name: 'Kagura', role: 'Mage' },
    26: { name: 'Chou', role: 'Fighter' },
    27: { name: 'Sun', role: 'Fighter' },
    28: { name: 'Alpha', role: 'Fighter' },
    29: { name: 'Ruby', role: 'Fighter' },
    30: { name: 'Yi Sun-shin', role: 'Assassin' },
    31: { name: 'Moskov', role: 'Marksman' },
    32: { name: 'Johnson', role: 'Tank' },
    33: { name: 'Cyclops', role: 'Mage' },
    34: { name: 'Estes', role: 'Support' },
    35: { name: 'Hilda', role: 'Fighter' },
    36: { name: 'Aurora', role: 'Mage' },
    37: { name: 'Lapu-Lapu', role: 'Fighter' },
    38: { name: 'Vexana', role: 'Mage' },
    39: { name: 'Roger', role: 'Fighter' },
    40: { name: 'Karrie', role: 'Marksman' },
    41: { name: 'Gatotkaca', role: 'Tank' },
    42: { name: 'Harley', role: 'Assassin' },
    43: { name: 'Irithel', role: 'Marksman' },
    44: { name: 'Grock', role: 'Tank' },
    45: { name: 'Argus', role: 'Fighter' },
    46: { name: 'Odette', role: 'Mage' },
    47: { name: 'Lancelot', role: 'Assassin' },
    48: { name: 'Diggie', role: 'Support' },
    49: { name: 'Hylos', role: 'Tank' },
    50: { name: 'Zhask', role: 'Mage' },
    51: { name: 'Helcurt', role: 'Assassin' },
    52: { name: 'Pharsa', role: 'Mage' },
    53: { name: 'Lesley', role: 'Marksman' },
    54: { name: 'Jawhead', role: 'Fighter' },
    55: { name: 'Angela', role: 'Support' },
    56: { name: 'Gusion', role: 'Assassin' },
    57: { name: 'Valir', role: 'Mage' },
    58: { name: 'Martis', role: 'Fighter' },
    59: { name: 'Uranus', role: 'Tank' },
    60: { name: 'Hanabi', role: 'Marksman' },
    61: { name: "Chang'e", role: 'Mage' },
    62: { name: 'Kaja', role: 'Support' },
    63: { name: 'Selena', role: 'Assassin' },
    64: { name: 'Aldous', role: 'Fighter' },
    65: { name: 'Claude', role: 'Marksman' },
    66: { name: 'Vale', role: 'Mage' },
    67: { name: 'Leomord', role: 'Fighter' },
    68: { name: 'Lunox', role: 'Mage' },
    69: { name: 'Hanzo', role: 'Assassin' },
    70: { name: 'Belerick', role: 'Tank' },
    71: { name: 'Kimmy', role: 'Marksman' },
    72: { name: 'Thamuz', role: 'Fighter' },
    73: { name: 'Harith', role: 'Mage' },
    74: { name: 'Minsitthar', role: 'Fighter' },
    75: { name: 'Kadita', role: 'Mage' },
    76: { name: 'Faramis', role: 'Support' },
    77: { name: 'Badang', role: 'Fighter' },
    78: { name: 'Khufra', role: 'Tank' },
    79: { name: 'Granger', role: 'Marksman' },
    80: { name: 'Guinevere', role: 'Fighter' },
    81: { name: 'Esmeralda', role: 'Tank' },
    82: { name: 'Terizla', role: 'Fighter' },
    83: { name: 'X.Borg', role: 'Fighter' },
    84: { name: 'Ling', role: 'Assassin' },
    85: { name: 'Dyrroth', role: 'Fighter' },
    86: { name: 'Lylia', role: 'Mage' },
    87: { name: 'Baxia', role: 'Tank' },
    88: { name: 'Masha', role: 'Fighter' },
    89: { name: 'Wanwan', role: 'Marksman' },
    90: { name: 'Silvanna', role: 'Fighter' },
    91: { name: 'Cecilion', role: 'Mage' },
    92: { name: 'Carmilla', role: 'Support' },
    93: { name: 'Atlas', role: 'Tank' },
    94: { name: 'Popol and Kupa', role: 'Marksman' },
    95: { name: 'Yu Zhong', role: 'Fighter' },
    96: { name: 'Luo Yi', role: 'Mage' },
    97: { name: 'Benedetta', role: 'Assassin' },
    98: { name: 'Khaleed', role: 'Fighter' },
    99: { name: 'Barats', role: 'Tank' },
    100: { name: 'Brody', role: 'Marksman' },
    101: { name: 'Yve', role: 'Mage' },
    102: { name: 'Mathilda', role: 'Support' },
    103: { name: 'Paquito', role: 'Fighter' },
    104: { name: 'Gloo', role: 'Tank' },
    105: { name: 'Beatrix', role: 'Marksman' },
    106: { name: 'Phoveus', role: 'Fighter' },
    107: { name: 'Natan', role: 'Marksman' },
    108: { name: 'Aulus', role: 'Fighter' },
    109: { name: 'Aamon', role: 'Assassin' },
    110: { name: 'Valentina', role: 'Mage' },
    111: { name: 'Edith', role: 'Tank' },
    112: { name: 'Floryn', role: 'Support' },
    113: { name: 'Yin', role: 'Fighter' },
    114: { name: 'Melissa', role: 'Marksman' },
    115: { name: 'Xavier', role: 'Mage' },
    116: { name: 'Julian', role: 'Fighter' },
    117: { name: 'Fredrinn', role: 'Fighter' },
    118: { name: 'Joy', role: 'Assassin' },
    119: { name: 'Novaria', role: 'Mage' },
    120: { name: 'Arlott', role: 'Fighter' },
    121: { name: 'Ixia', role: 'Marksman' },
    122: { name: 'Nolan', role: 'Assassin' },
    123: { name: 'Cici', role: 'Fighter' },
    124: { name: 'Chip', role: 'Support' },
    125: { name: 'Zhuxin', role: 'Mage' },
    126: { name: 'Suyou', role: 'Assassin' },
    127: { name: 'Lukas', role: 'Fighter' },
    128: { name: 'Kalea', role: 'Support' },
    129: { name: 'Zetian', role: 'Mage' }
  };

  const MODES = {
    1: 'Classic',
    2: 'Ranked',
    3: 'Brawl',
    4: 'VS AI',
    5: 'Human vs AI',
    7: 'Custom',
    8: 'Ranked (Mythic+)',
    12: 'Arcade',
    14: 'Magic Chess',
    15: 'MCL Championship',
    18: 'Rising Open',
    20: 'Mayhem / Brawl Event'
  };

  function getHero(id) {
    const numId = Number(id);
    const info = HEROES[numId];
    if (!info) {
      return {
        id: numId,
        name: `Hero #${numId || '?'}`,
        role: 'Unknown',
        initials: 'ML',
        gradient: 'from-slate-600 to-slate-800'
      };
    }
    const initials = info.name
      .split(/[\s-]+/)
      .map(w => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return {
      id: numId,
      name: info.name,
      role: info.role,
      initials,
      gradient: ROLE_COLORS[info.role] || 'from-indigo-500 to-purple-700'
    };
  }

  function getModeName(pvpType) {
    return MODES[Number(pvpType)] || `Mode #${pvpType}`;
  }

  return { HEROES, MODES, getHero, getModeName };
})();
