import qiskit
from qiskit import QuantumCircuit
from qiskit.primitives import StatevectorSampler

print("Qiskit versão:", qiskit.__version__)

# Estado de Bell: 2 qubits emaranhados
qc = QuantumCircuit(2)
qc.h(0)       # coloca o qubit 0 em superposição
qc.cx(0, 1)   # emaranha o qubit 0 com o qubit 1
qc.measure_all()

print(qc.draw())

result = StatevectorSampler().run([qc], shots=1000).result()
print("Resultado (1000 medições):", result[0].data.meas.get_counts())
