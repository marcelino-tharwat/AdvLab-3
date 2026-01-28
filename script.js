// ===============================
//--Shape Abstract Class

function Shape() {
  if (this.constructor === Shape) {
    throw new Error("Cannot create instance from Shape (Abstract Class)");
  }
}

Object.defineProperty(Shape.prototype, "area", {
  get: function () {
    throw new Error("Area must be implemented");
  },
});

Object.defineProperty(Shape.prototype, "perimeter", {
  get: function () {
    throw new Error("Perimeter must be implemented");
  },
});

// ===============================
//--Rectangle Constructor

let rectangleCreated = false;

function Rectangle(width, height) {
  if (rectangleCreated) {
    throw new Error("Only one Rectangle allowed");
  }

  Shape.call(this);

  let _width = width;
  let _height = height;

  Object.defineProperty(this, "width", {
    get: function () {
      return _width;
    },
    set: function (val) {
      if (val <= 0) throw new Error("Width must be positive");
      _width = val;
    },
  });

  Object.defineProperty(this, "height", {
    get: function () {
      return _height;
    },
    set: function (val) {
      if (val <= 0) throw new Error("Height must be positive");
      _height = val;
    },
  });

  rectangleCreated = true;
}

Rectangle.prototype = Object.create(Shape.prototype);
Rectangle.prototype.constructor = Rectangle;

Object.defineProperty(Rectangle.prototype, "area", {
  get: function () {
    return this.width * this.height;
  },
});

Object.defineProperty(Rectangle.prototype, "perimeter", {
  get: function () {
    return 2 * (this.width + this.height);
  },
});

Rectangle.prototype.toString = function () {
  return (
    "Rectangle => " +
    "Width: " +
    this.width +
    ", Height: " +
    this.height +
    ", Area: " +
    this.area +
    ", Perimeter: " +
    this.perimeter
  );
};

//~ Enable arithmetic operations using area
Rectangle.prototype.valueOf = function () {
  return this.area;
};

// ===============================
//--Square Constructor

let squareCreated = false;

function Square(side) {
  if (squareCreated) {
    throw new Error("Only one Square allowed");
  }

  Rectangle.call(this, side, side);

  Square.count++;
  squareCreated = true;
}

Square.count = 0;

Square.prototype = Object.create(Rectangle.prototype);
Square.prototype.constructor = Square;

Square.prototype.toString = function () {
  return (
    "Square => " +
    "Side: " +
    this.width +
    ", Area: " +
    this.area +
    ", Perimeter: " +
    this.perimeter
  );
};

console.log("=== Shape Tests ===");

try {
  let s = new Shape();
} catch (e) {
  console.log(e.message);
}

console.log("=== Rectangle Tests ===");

let rect1 = new Rectangle(10, 6);
console.log(rect1.toString());

let fakeRect = { valueOf: () => 37 };
console.log(rect1 + fakeRect); // 97
console.log(rect1 - fakeRect); // 23

try {
  let rect2 = new Rectangle(5, 7);
} catch (e) {
  console.log(e.message);
}

console.log("=== Square Tests ===");

let sq1 = new Square(5);
console.log(sq1.toString());
console.log("Square Count:", Square.count);

try {
  let sq2 = new Square(7);
} catch (e) {
  console.log(e.message);
}

// ===============================
//--Vehicle Base Class

function Vehicle(speed, color) {
  let _speed = speed;
  let _color = color;

  Object.defineProperty(this, "speed", {
    get: function () {
      return _speed;
    },
    set: function (val) {
      if (typeof val !== "number") {
        throw new Error("speed must be a number");
      }
      _speed = val;
    },
  });

  Object.defineProperty(this, "color", {
    get: function () {
      return _color;
    },
    set: function (val) {
      if (typeof val !== "number") {
        throw new Error("color must be a number");
      }
      _color = val;
    },
  });
}

Vehicle.prototype.turnLeft = function () {
  return "Turning Left";
};
Vehicle.prototype.turnRight = function () {
  return "Turning Right";
};
Vehicle.prototype.start = function () {
  return true;
};
Vehicle.prototype.stop = function () {
  return true;
};
Vehicle.prototype.goForward = function () {
  return "Going Forward";
};
Vehicle.prototype.goBackward = function () {
  return "Going Backward";
};

Vehicle.prototype.toString = function () {
  return "Vehicle => speed: " + this.speed + ", color: " + this.color;
};
Vehicle.prototype.valueOf = function () {
  return this.speed;
};

// ===============================
//--Bicycle (inherits Vehicle)

function Bicycle(speed, color) {
  Vehicle.call(this, speed, color);
}

Bicycle.prototype = Object.create(Vehicle.prototype);
Bicycle.prototype.constructor = Bicycle;

Bicycle.prototype.ringBell = function () {
  return "Ring Ring";
};

Bicycle.prototype.toString = function () {
  return "Bicycle => speed: " + this.speed;
};

Bicycle.prototype.valueOf = function () {
  return this.speed;
};

// ===============================
//--MotorVehicle (inherits Vehicle)

function MotorVehicle(speed, color, sizeOfEngine, licencePlate) {
  Vehicle.call(this, speed, color);

  let _sizeOfEngine = sizeOfEngine;
  let _licencePlate = licencePlate;

  Object.defineProperty(this, "sizeOfEngine", {
    get: function () {
      return _sizeOfEngine;
    },
    set: function (val) {
      if (typeof val !== "number") {
        throw new Error("sizeOfEngine must be number");
      }
      _sizeOfEngine = val;
    },
  });

  Object.defineProperty(this, "licencePlate", {
    get: function () {
      return _licencePlate;
    },
    set: function (val) {
      if (typeof val !== "string") {
        throw new Error("licencePlate must be string");
      }
      _licencePlate = val;
    },
  });
}

MotorVehicle.prototype = Object.create(Vehicle.prototype);
MotorVehicle.prototype.constructor = MotorVehicle;

MotorVehicle.prototype.getSizeOfEngine = function () {
  return this.sizeOfEngine;
};

MotorVehicle.prototype.getLicensePlate = function () {
  return this.licencePlate;
};

MotorVehicle.prototype.toString = function () {
  return "MotorVehicle => engine: " + this.sizeOfEngine;
};

MotorVehicle.prototype.valueOf = function () {
  return this.sizeOfEngine;
};

// ===============================
//--Car

function Car(speed, color, engine, plate, numOfDoors, numWheels, weight) {
  MotorVehicle.call(this, speed, color, engine, plate);

  let _numOfDoors = numOfDoors;

  Object.defineProperty(this, "numOfDoors", {
    get: function () {
      return _numOfDoors;
    },
    set: function (val) {
      if (typeof val !== "number") {
        throw new Error("numOfDoors must be number");
      }
      _numOfDoors = val;
    },
  });

  this.numWheels = numWheels;
  this.weight = weight;
}

Car.prototype = Object.create(MotorVehicle.prototype);
Car.prototype.constructor = Car;

Car.prototype.switchOnAirCon = function () {
  return "Air Condition ON ";
};

Car.prototype.getNumOfDoors = function () {
  return this.numOfDoors;
};

Car.prototype.toString = function () {
  return "Car => doors: " + this.numOfDoors;
};

Car.prototype.valueOf = function () {
  return this.numOfDoors;
};

// ===============================
//--DumpTruck (inherits MotorVehicle)

function DumpTruck(
  speed,
  color,
  engine,
  plate,
  loadCapacity,
  numWheels,
  weight,
) {
  MotorVehicle.call(this, speed, color, engine, plate);

  this.loadCapacity = loadCapacity;
  this.numWheels = numWheels;
  this.weight = weight;
}

DumpTruck.prototype = Object.create(MotorVehicle.prototype);
DumpTruck.prototype.constructor = DumpTruck;

DumpTruck.prototype.raiseLoad = function () {
  return "Load Raised ";
};

DumpTruck.prototype.lowerLoad = function () {
  return "Load Lowered ";
};

DumpTruck.prototype.toString = function () {
  return "DumpTruck => loadCapacity: " + this.loadCapacity;
};

DumpTruck.prototype.valueOf = function () {
  return this.loadCapacity;
};

console.log("=== Vehicle Tests ===");

var bike = new Bicycle(20, 1);
console.log(bike.ringBell());
console.log(bike.toString());

var car = new Car(120, 2, 2000, "ABC123", 4, 4, 1500);
console.log(car.switchOnAirCon());
console.log(car.toString());

var truck = new DumpTruck(80, 3, 5000, "TRK99", 10000, 8, 6000);
console.log(truck.raiseLoad());
console.log(truck.toString());

console.log(car + bike);
