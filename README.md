# Code principles

SOLID

S - Single responsibility principle
O - Open Closed principle
L - Liskov Substitution principle
I - Interface Segregation principle
D - Dependency Inversion principle

## Flow of control

Code three defined during the runtime execution

The Inversion of Control (IoC) principle comes to invert the flow of control

## Composition, Aggregation and Association

Composition - A object lives inside a block scope, like a class, and when the class dies the object dies too

Aggregation - A object lives outside the block scope where it's being used and when this block scope finishes the object is still available to use. Injecting dependencies in a class is a aggregation because the dependencies needs to live outside the class

Association - Is composed by Composition and Aggregation

## Dependency Inversion

High-level (business logic - use cases) modules should not depend on low-level (infrastructure - external services) modules

> Both should depend on abstraction

## Factories

## Dependency Injection Container

Register inside the container all the dependencies that needs to be injected

> Type for register classes

```
type Constructor = new () => void;

```

## Decorators

Decorator is a pattern that allows extending the behavior of a class by abstracting it in just one place

To use decorators in typescript we need to enable 2 flags on `tsconfig.json`:

```
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true /*
```

When this flag is active `emitDecoratorMetadata`, typescript emits some extra metadata like the `design:paramtypes` which contains a list of the dependencies a class receive in the constructor
