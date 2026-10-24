The chain pin → EXTI → NVIC → handler: every link has its own enable. Clearing `PR` in the first line of the handler is a habit that saves you from endless interrupts.
