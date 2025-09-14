import { Character } from '../character';

describe('constructor', () => {
  const testCasesError = [
    ['A', 'Bowman', 'Название должно быть строкой от 2 до 10 символов'],
    ['VeryLongName', 'Bowman', 'Название должно быть строкой от 2 до 10 символов'],
    [123, 'Bowman', 'Название должно быть строкой от 2 до 10 символов'],
    ['Archer', 'Archer', 'Некорректный тип персонажа']
  ];

  testCasesError.forEach(([name, type, error], index) => {
    test(`Тест ${index + 1}: имя=${name}, тип=${type}`, () => {
      expect(() => new Character(name, type)).toThrow(error);
    });
  });

  const testCases = [
    ['Le', 'Bowman'],
    ['Legolas', 'Swordsman'],
    ['LongName1', 'Magician']
  ];
  testCases.forEach(([name, type], index) => {
    test(`Тест ${index + 1}: имя=${name}`, () => {
      const character = new Character(name, type);
      expect(character).toEqual({
        name: name,
        type: type,
        health: 100,
        level: 1
      });
    });
  });
});

describe('levelUp', () => {
  let character;

  beforeEach(() => {
    character = new Character('Warrior', 'Swordsman');
    character.attack = 100;
    character.defense = 50;
  });

  test('увеличивает уровень и характеристики, если персонаж жив', () => {
    character.levelUp();
    expect(character.level).toBe(2);
    expect(character.attack).toBeCloseTo(120);
    expect(character.defense).toBeCloseTo(60);
    expect(character.health).toBe(100);
  });

  test('выбрасывает ошибку, если персонаж мертв', () => {
    character.health = 0;
    expect(() => character.levelUp()).toThrow('Ваш персонаж мертв');
  });
});

describe('damage', () => {
  let character;

  beforeEach(() => {
    character = new Character('Warrior', 'Swordsman');
    character.defense = 50;
  });

  test.each([
    [50, 75], // 100 - (50 * (1 - 50/100)) = 100 - 25 = 75
    [100, 50], // 100 - (100 * 0.5) = 50
    [200, 0] // 100 - (200 * 0.5) = 0
  ])('при points = %i здоровье становится %i', (points, expectedHealth) => {
    character.damage(points);
    expect(character.health).toBe(expectedHealth);
  });

  test('не изменяет здоровье, если персонаж уже мертв', () => {
    character.health = -10;
    character.damage(1000);
    expect(character.health).toBe(-10);
  });
});