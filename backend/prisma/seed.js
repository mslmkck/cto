"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Starting database seeding...');
    const hashedPassword = await bcrypt_1.default.hash('password123', 10);
    const company1 = await prisma.company.create({
        data: {
            name: 'Tech Industries Ltd.',
            description: 'Leading manufacturing company',
            contactEmail: 'contact@techindustries.com',
            contactPhone: '+1234567890',
            address: '123 Industrial Ave, Tech City',
        },
    });
    const company2 = await prisma.company.create({
        data: {
            name: 'Production Systems Inc.',
            description: 'Advanced production systems',
            contactEmail: 'info@prodsystems.com',
            contactPhone: '+0987654321',
            address: '456 Factory Road, Production Town',
        },
    });
    const adminUser = await prisma.user.create({
        data: {
            email: 'admin@techindustries.com',
            password: hashedPassword,
            name: 'Admin User',
            role: client_1.UserRole.COMPANY_ADMIN,
            companyId: company1.id,
        },
    });
    const techUser = await prisma.user.create({
        data: {
            email: 'tech@service.com',
            password: hashedPassword,
            name: 'Service Technician',
            role: client_1.UserRole.SERVICE_TECH,
            companyId: null,
        },
    });
    const regularUser = await prisma.user.create({
        data: {
            email: 'user@techindustries.com',
            password: hashedPassword,
            name: 'Regular User',
            role: client_1.UserRole.USER,
            companyId: company1.id,
        },
    });
    const machine1 = await prisma.machine.create({
        data: {
            companyId: company1.id,
            modelName: 'Industrial Press X200',
            category: 'Press Machine',
            serialNumber: 'IPX200-2023-001',
            description: 'Heavy-duty industrial press for metal forming',
        },
    });
    const machine2 = await prisma.machine.create({
        data: {
            companyId: company1.id,
            modelName: 'Conveyor Belt System CB-500',
            category: 'Conveyor',
            serialNumber: 'CBS500-2023-042',
            description: 'Automated conveyor system for production line',
        },
    });
    const machine3 = await prisma.machine.create({
        data: {
            companyId: company2.id,
            modelName: 'Robotic Arm RA-3000',
            category: 'Robotics',
            serialNumber: 'RA3000-2023-015',
            description: 'Precision robotic arm for assembly operations',
        },
    });
    const faultRequest1 = await prisma.faultRequest.create({
        data: {
            userId: regularUser.id,
            machineId: machine1.id,
            companyId: company1.id,
            title: 'Press machine making unusual noise',
            description: 'The hydraulic press is making a grinding noise during operation. Need urgent inspection.',
            status: client_1.FaultStatus.IN_PROGRESS,
            priority: client_1.Priority.HIGH,
            assignedTo: techUser.id,
        },
    });
    const faultRequest2 = await prisma.faultRequest.create({
        data: {
            userId: regularUser.id,
            machineId: machine2.id,
            companyId: company1.id,
            title: 'Conveyor belt speed issue',
            description: 'The conveyor belt is running slower than usual, affecting production speed.',
            status: client_1.FaultStatus.PENDING,
            priority: client_1.Priority.MEDIUM,
        },
    });
    await prisma.notification.create({
        data: {
            userId: adminUser.id,
            message: 'New fault request created: Press machine making unusual noise',
            isRead: false,
        },
    });
    await prisma.notification.create({
        data: {
            userId: techUser.id,
            message: 'You have been assigned to: Press machine making unusual noise',
            isRead: false,
        },
    });
    console.log('Database seeding completed successfully!');
    console.log('\nTest Users:');
    console.log('Admin: admin@techindustries.com / password123');
    console.log('Technician: tech@service.com / password123');
    console.log('User: user@techindustries.com / password123');
}
main()
    .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
