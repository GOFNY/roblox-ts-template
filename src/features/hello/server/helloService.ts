import { OnStart, Service } from "@flamework/core";

import { makeHello } from "../shared/makeHello";

@Service()
export class HelloService implements OnStart {
	onStart(): void {
		print(makeHello("server"));
	}
}
