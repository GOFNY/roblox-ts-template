import { Flamework } from "@flamework/core";

Flamework.addPathsGlob("src/**/shared/**/*Component.ts");
Flamework.addPathsGlob("src/**/client/**/*Component.ts");
Flamework.addPathsGlob("src/**/client/**/*Controller.ts");

Flamework.ignite();
print("Client started");
