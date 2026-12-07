# TypeScript and Object-Oriented Programming

## 1. How does TypeScript enforce type safety in this object-oriented program?
It checks types before the code runs. If I pass a string as a price the compiler shows an error right away instead of the app breaking later. 

## 2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
`sku`, `name`, `price`,  `constructor` and `displayDetails()` are written once in Product. The subclasses reuse them with `extends` and only add what's different, like weight, fileSize and their own tax rule.

## 3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
They control who can change the data. The bulk discount rules are `private`, so outside code can't change them by accident.

## 4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?
If I add a `SubscriptionProduct`, I just make a new class that extends `Product` and gives it its own `getPriceWithTax()`. Then I put it in the same array with the other products. The loop, `calculateTax()` and the sorting code don't need any changes, because they just ask each product for its price and each one knows how to answer. So I don't have to rewrite anything or add new if checks.


### Questions?

[Dmitry Ulasau](https://github.com/dmitryulasau)