export class Character {
  constructor(name, type) {
    if (typeof name != 'string' || name.length < 2 || name.length > 10) {
      throw new Error('Название должно быть строкой от 2 до 10 символов');
    }
    if (!['Bowman', 'Swordsman', 'Magician', 'Daemon', 'Undead', 'Zombie'].includes(type)) {
      throw new Error('Некорректный тип персонажа');
    }

    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
  }

  levelUp() {
    if (this.health === 0) {
      throw new Error('Ваш персонаж мертв');
    }
    this.level += 1;
    this.attack *= 1.2;
    this.defense *= 1.2;
    this.health = 100;
  }

  damage(points) {
    if (this.health < 0) {
      return;
    }
    this.health -= points * (1 - (this.defense / 100));
  }
}

