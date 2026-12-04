import { motion, MotionValue } from "framer-motion";

export const SMicon = ({
	img,
	title,
	iconSize
}:{
	img: string,
	title: string,
	iconSize: MotionValue<number>
})=> {
	return (
		<motion.img
			className="p-2"
			src={img}
			style={{ 
				width: iconSize,
				height: iconSize 
			}}
			alt={title}
		/>
	)
}