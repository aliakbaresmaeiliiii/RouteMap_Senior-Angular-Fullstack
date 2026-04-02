# OOP

## Goal
Write maintainable, extensible code using OOP principles (especially in TypeScript/JavaScript).

## What to learn
- SOLID fundamentals:
  - Single Responsibility
  - Open/Closed
  - Liskov Substitution
  - Interface Segregation
  - Dependency Inversion
- Composition-first design:
  - Prefer small collaborating objects over deep inheritance trees
- Polymorphism in practice:
  - Interfaces/types, strategy pattern, and clear contracts
- Common patterns to recognize:
  - Factory (object creation)
  - Strategy (swap algorithms/behaviors)
  - Observer (eventing)
  - Decorator (augment behavior)

## Senior best practices checklist
- Model the domain: name types/classes after business concepts, not implementation details.
- Keep objects small and focused; refactor when responsibilities grow.
- Make dependencies explicit (inject services rather than importing global singletons everywhere).
- Use immutability where it reduces bugs (especially for value objects).
- Avoid “inheritance for reuse” when composition is clearer.

## Practice ideas
- Refactor a messy module into:
  - Interfaces for boundaries
  - Separate implementations for different strategies
- Build a tiny domain model (e.g., orders/payments) using:
  - Value objects
  - Services for orchestration
  - Strategy for pricing/tax rules

## Starter code
- `oop-patterns.example.ts` contains small, runnable Strategy + Composition examples.

Run it:
- `cd OOP`
- `npm install`
- `npm run demo`

## Definition of done
- You can explain why a design is testable and how responsibilities are separated.

