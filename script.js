let currentUser = null;
let patients = [
    {
        id: 1,
        name: "Maria Silva Santos",
        cpf: "123.456.789-00",
        phone: "(11) 99999-1234",
        email: "maria@email.com",
        birth: "1979-05-15",
        gender: "F",
        address: "Rua das Flores, 123",
        city: "São Paulo",
        lastConsult: "15/03/2024"
    },
    {
        id: 2,
        name: "João Pereira Lima",
        cpf: "987.654.321-00",
        phone: "(11) 88888-5678",
        email: "joao@email.com",
        birth: "1992-08-20",
        gender: "M",
        address: "Av. Principal, 456",
        city: "São Paulo",
        lastConsult: "12/03/2024"
    },
    {
        id: 3,
        name: "Ana Costa Oliveira",
        cpf: "456.789.123-00",
        phone: "(11) 77777-9101",
        email: "ana@email.com",
        birth: "1996-02-10",
        gender: "F",
        address: "Rua do Centro, 789",
        city: "São Paulo",
        lastConsult: "10/03/2024"
    }
];

// Funções de navegação
function showScreen(screenId) {
    // Esconder todas as telas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Mostrar tela específica
    document.getElementById(screenId).classList.add('active');
}

function showDashboard() {
    showScreen('dashboardScreen');
}

function showPatientForm() {
    showScreen('patientFormScreen');
    // Limpar formulário
    document.querySelector('.patient-form').reset();
}

function showPatientList() {
    showScreen('patientListScreen');
    renderPatientsTable();
}

function logout() {
    currentUser = null;
    showScreen('loginScreen');
    // Limpar formulário de login
    document.querySelector('.login-form').reset();
}

// Função de login
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const userType = formData.get('userType');
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Validação simples (em um sistema real, seria feita no backend)
    if (email && password) {
        currentUser = {
            email: email,
            type: userType,
            name: getUserName(userType)
        };
        
        // Atualizar nome do usuário no dashboard
        document.getElementById('userName').textContent = currentUser.name;
        
        // Mostrar sucesso
        showToast('Login realizado com sucesso!', 'success');
        
        // Ir para dashboard
        showDashboard();
    } else {
        showToast('Por favor, preencha todos os campos', 'error');
    }
}

function getUserName(userType) {
    const names = {
        'medico': 'Dr. João Silva',
        'enfermeiro': 'Enf. Maria Santos',
        'admin': 'Admin. Carlos Oliveira'
    };
    return names[userType] || 'Usuário';
}

// Função para cadastrar paciente
function handlePatientSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newPatient = {
        id: patients.length + 1,
        name: formData.get('patientName'),
        cpf: formData.get('patientCpf'),
        phone: formData.get('patientPhone'),
        email: formData.get('patientEmail'),
        birth: formData.get('patientBirth'),
        gender: formData.get('patientGender'),
        address: formData.get('patientAddress'),
        city: formData.get('patientCity'),
        lastConsult: new Date().toLocaleDateString('pt-BR')
    };
    
    // Adicionar à lista de pacientes
    patients.push(newPatient);
    
    // Mostrar sucesso
    showToast('Paciente cadastrado com sucesso!', 'success');
    
    // Voltar para dashboard
    showDashboard();
}

// Função para renderizar tabela de pacientes
function renderPatientsTable() {
    const tbody = document.getElementById('patientsTableBody');
    tbody.innerHTML = '';
    
    patients.forEach(patient => {
        const age = calculateAge(patient.birth);
        const row = `
            <tr>
                <td>${patient.name}</td>
                <td>${patient.cpf}</td>
                <td>${patient.phone}</td>
                <td>${age}</td>
                <td>${patient.lastConsult}</td>
                <td>
                    <button class="btn-action" title="Visualizar" onclick="viewPatient(${patient.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action" title="Editar" onclick="editPatient(${patient.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Função para calcular idade
function calculateAge(birthDate) {
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

// Função de busca
function searchPatients(searchTerm) {
    const filteredPatients = patients.filter(patient => 
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.cpf.includes(searchTerm) ||
        patient.phone.includes(searchTerm)
    );
    
    const tbody = document.getElementById('patientsTableBody');
    tbody.innerHTML = '';
    
    filteredPatients.forEach(patient => {
        const age = calculateAge(patient.birth);
        const row = `
            <tr>
                <td>${patient.name}</td>
                <td>${patient.cpf}</td>
                <td>${patient.phone}</td>
                <td>${age}</td>
                <td>${patient.lastConsult}</td>
                <td>
                    <button class="btn-action" title="Visualizar" onclick="viewPatient(${patient.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action" title="Editar" onclick="editPatient(${patient.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Funções dos botões de ação da tabela
function viewPatient(patientId) {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
        alert(`Visualizando paciente: ${patient.name}\nCPF: ${patient.cpf}\nTelefone: ${patient.phone}`);
    }
}

function editPatient(patientId) {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
        alert(`Editando paciente: ${patient.name}\n(Funcionalidade de edição seria implementada aqui)`);
    }
}

// Função para mostrar notificações
function showToast(message, type = 'info') {
    // Criar elemento de toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // Estilos do toast
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 6px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Adicionar ao DOM
    document.body.appendChild(toast);
    
    // Remover após 3 segundos
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Adicionar estilos de animação do toast
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Máscaras para inputs
document.addEventListener('DOMContentLoaded', function() {
    // Máscara para CPF
    const cpfInput = document.getElementById('patientCpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        });
    }
    
    // Máscara para telefone
    const phoneInput = document.getElementById('patientPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{2})(\d)/, '($1) $2');
            value = value.replace(/(\d)(\d{4})$/, '$1-$2');
            e.target.value = value;
        });
    }
});