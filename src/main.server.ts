import { Flamework } from "@flamework/core";

Flamework.addPathsGlob("src/**/shared/**/*Component.ts");
Flamework.addPathsGlob("src/**/server/**/*Component.ts");
Flamework.addPathsGlob("src/**/server/**/*Service.ts");

Flamework.ignite();
print("Server started");
