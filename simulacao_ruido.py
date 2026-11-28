"""
Simula o mesmo circuito de duas formas:
  1) simulador ideal (sem erros)
  2) simulador que imita um computador quântico real da IBM (com ruído)
Não precisa de conta IBM: o "FakeBackend" usa dados de calibração reais salvos no pacote.
"""
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from qiskit_ibm_runtime.fake_provider import FakeBrisbane

SHOTS = 2000

# Estado GHZ de 3 qubits: só deveria dar '000' ou '111'
qc = QuantumCircuit(3)
qc.h(0)
qc.cx(0, 1)
qc.cx(1, 2)
qc.measure_all()
print(qc.draw())

# 1) Simulação ideal
ideal = AerSimulator()
counts_ideal = ideal.run(transpile(qc, ideal), shots=SHOTS).result().get_counts()

# 2) Simulação com ruído de um processador IBM real (Brisbane, 127 qubits)
fake = FakeBrisbane()
ruidoso = AerSimulator.from_backend(fake)
counts_ruido = ruidoso.run(transpile(qc, ruidoso), shots=SHOTS).result().get_counts()


def mostrar(titulo, counts):
    print(f"\n{titulo}")
    for estado, n in sorted(counts.items(), key=lambda x: -x[1]):
        barra = "█" * round(40 * n / SHOTS)
        print(f"  {estado}  {n:5d}  {barra}")
    erro = sum(n for e, n in counts.items() if e not in ("000", "111"))
    print(f"  -> resultados 'errados': {erro} ({100 * erro / SHOTS:.1f}%)")


mostrar("IDEAL (sem ruído)", counts_ideal)
mostrar(f"COM RUÍDO (imitando {fake.name})", counts_ruido)
