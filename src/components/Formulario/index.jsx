import {useState} from "react";
const Formulario = () => {
	let [materiaA, setMateriaA] = useState(0);
	let [materiaB, setMateriaB] = useState(0);
	let [materiaC, setMateriaC] = useState(0);

	let [nome, setNome] = useState("");

	function calcularMedia() {
		let media = (materiaA + materiaB + materiaC) / 3;
		console.log(media);

		if (media >= 7) {
			return <p>O aluno foi aprovado</p>;
		} else {
			return <p>O aluno foi reprovado</p>;
		}
	}
	return (
		<form action="">
			<input
				type="number"
				placeholder="Nota matéria A"
				onChange={(e) => setMateriaA(parseInt(e.target.value))}
			/>
			<input
				type="number"
				placeholder="Nota matéria B"
				onChange={(e) => setMateriaB(parseInt(e.target.value))}
			/>
			<input
				type="number"
				placeholder="Nota matéria C"
				onChange={(e) => setMateriaC(parseInt(e.target.value))}
			/>
			<p>{calcularMedia()}</p>
		</form>
	);
};
export default Formulario;
