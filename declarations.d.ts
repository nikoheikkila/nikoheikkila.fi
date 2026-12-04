declare module "*.scss" {
	const content: Record<string, string>;
	export = content;
}

declare module "*.png" {
	const _: string;
	export default _;
}
