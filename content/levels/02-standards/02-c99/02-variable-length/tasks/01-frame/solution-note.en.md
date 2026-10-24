One `malloc` for header and data: one free, data adjacent in memory, the frame can be passed on as one buffer. Sizes come from `sizeof` of the field itself so the type cannot be mixed up.
