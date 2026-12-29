import { Controller, OnStart } from "@flamework/core";

import { makeHello } from "../shared/makeHello";

@Controller()
export class HelloController implements OnStart {
	onStart(): void {
		print(makeHello("client"));
	}
}
