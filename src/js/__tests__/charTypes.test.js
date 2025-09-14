import { Bowerman, Swordsman, Magician, Daemon, Undead, Zombie } from '../charTypes';

describe('Bowerman', () => {
  test('создаёт экземпляр с корректными свойствами', () => {
    const bowerman = new Bowerman('Bowman');
    expect(bowerman).toEqual({
      name: 'Bowman',
      type: 'Bowman',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25
    });
  });
});

describe('Swordsman', () => {
  test('создаёт экземпляр с корректными свойствами', () => {
    const swordsman = new Swordsman('Swordsman');
    expect(swordsman).toEqual({
      name: 'Swordsman',
      type: 'Swordsman',
      health: 100,
      level: 1,
      attack: 40,
      defence: 10
    });
  });
});

describe('Magician', () => {
  test('создаёт экземпляр с корректными свойствами', () => {
    const magician = new Magician('Magician');
    expect(magician).toEqual({
      name: 'Magician',
      type: 'Magician',
      health: 100,
      level: 1,
      attack: 10,
      defence: 40
    });
  });
});

describe('Daemon', () => {
  test('создаёт экземпляр с корректными свойствами', () => {
    const daemon = new Daemon('Daemon');
    expect(daemon).toEqual({
      name: 'Daemon',
      type: 'Daemon',
      health: 100,
      level: 1,
      attack: 10,
      defence: 40
    });
  });
});

describe('Undead', () => {
  test('создаёт экземпляр с корректными свойствами', () => {
    const undead = new Undead('Undead');
    expect(undead).toEqual({
      name: 'Undead',
      type: 'Undead',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25
    });
  });
});

describe('Zombie', () => {
  test('создаёт экземпляр с корректными свойствами', () => {
    const zombie = new Zombie('Zombie');
    expect(zombie).toEqual({
      name: 'Zombie',
      type: 'Zombie',
      health: 100,
      level: 1,
      attack: 40,
      defence: 10
    });
  });
});
