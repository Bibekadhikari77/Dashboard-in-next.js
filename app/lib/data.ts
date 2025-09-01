import postgres from 'postgres';
import {
  CustomerField,
  CustomersTableType,
  InvoiceForm,
  InvoicesTable,
  LatestInvoiceRaw,
  Revenue,
} from './definitions';
import { formatCurrency } from './utils';

// Check if database URL is configured and we want to use it
// For development, we'll use placeholder data unless explicitly enabled
const isDbConfigured = Boolean(
  process.env.POSTGRES_URL && 
  process.env.POSTGRES_URL.trim() !== '' &&
  !process.env.POSTGRES_URL.includes('YOUR_POSTGRES_URL') &&
  process.env.ENABLE_DATABASE === 'true'
);

const sql = isDbConfigured ? postgres(process.env.POSTGRES_URL!, { ssl: 'require' }) : null;

export async function fetchRevenue() {
  // Return placeholder data if database is not configured
  if (!isDbConfigured) {
    console.log('Database not configured, returning placeholder data');
    // Simulate slow data fetch even with placeholder data for Chapter 8 demo
    console.log('Fetching revenue data...');
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log('Data fetch completed after 3 seconds.');
    return [
      { month: 'Jan', revenue: 2000 },
      { month: 'Feb', revenue: 1800 },
      { month: 'Mar', revenue: 2200 },
      { month: 'Apr', revenue: 2500 },
      { month: 'May', revenue: 2300 },
      { month: 'Jun', revenue: 3200 },
      { month: 'Jul', revenue: 3500 },
      { month: 'Aug', revenue: 3700 },
      { month: 'Sep', revenue: 2500 },
      { month: 'Oct', revenue: 2800 },
      { month: 'Nov', revenue: 3000 },
      { month: 'Dec', revenue: 4800 },
    ];
  }

  try {
    // Artificially delay a response for demo purposes.
    // Don't do this in production :)

    console.log('Fetching revenue data...');
    await new Promise((resolve) => setTimeout(resolve, 3000));

    const data = await sql!<Revenue[]>`SELECT * FROM revenue`;

    console.log('Data fetch completed after 3 seconds.');

    return data;
  } catch (error) {
    console.error('Database Error:', error);
    console.log('Database tables not found, returning placeholder revenue data');
    
    // Return placeholder revenue data for development
    return [
      { month: 'Jan', revenue: 2000 },
      { month: 'Feb', revenue: 1800 },
      { month: 'Mar', revenue: 2200 },
      { month: 'Apr', revenue: 2500 },
      { month: 'May', revenue: 2300 },
      { month: 'Jun', revenue: 3200 },
      { month: 'Jul', revenue: 3500 },
      { month: 'Aug', revenue: 3700 },
      { month: 'Sep', revenue: 2500 },
      { month: 'Oct', revenue: 2800 },
      { month: 'Nov', revenue: 3000 },
      { month: 'Dec', revenue: 4800 },
    ];
  }
}

export async function fetchLatestInvoices() {
  // Return placeholder data if database is not configured
  if (!isDbConfigured) {
    console.log('Database not configured, returning placeholder invoice data');
    return [
      {
        id: '1',
        name: 'John Doe',
        image_url: '/customers/evil-rabbit.png',
        email: 'john@example.com',
        amount: '$1,200.00',
      },
      {
        id: '2',
        name: 'Jane Smith',
        image_url: '/customers/delba-de-oliveira.png',
        email: 'jane@example.com',
        amount: '$800.50',
      },
      {
        id: '3',
        name: 'Bob Johnson',
        image_url: '/customers/lee-robinson.png',
        email: 'bob@example.com',
        amount: '$1,500.75',
      },
      {
        id: '4',
        name: 'Alice Wilson',
        image_url: '/customers/michael-novotny.png',
        email: 'alice@example.com',
        amount: '$600.25',
      },
      {
        id: '5',
        name: 'Charlie Brown',
        image_url: '/customers/amy-burns.png',
        email: 'charlie@example.com',
        amount: '$2,100.00',
      },
    ];
  }

  try {
    const data = await sql!<LatestInvoiceRaw[]>`
      SELECT invoices.amount, customers.name, customers.image_url, customers.email, invoices.id
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      ORDER BY invoices.date DESC
      LIMIT 5`;

    const latestInvoices = data.map((invoice) => ({
      ...invoice,
      amount: formatCurrency(invoice.amount),
    }));
    return latestInvoices;
  } catch (error) {
    console.error('Database Error:', error);
    console.log('Database tables not found, returning placeholder latest invoices data');
    
    // Return placeholder latest invoices for development
    return [
      {
        id: '1',
        name: 'John Doe',
        image_url: '/customers/evil-rabbit.png',
        email: 'john@example.com',
        amount: '$1,200.00',
      },
      {
        id: '2',
        name: 'Jane Smith',
        image_url: '/customers/delba-de-oliveira.png',
        email: 'jane@example.com',
        amount: '$800.50',
      },
      {
        id: '3',
        name: 'Bob Johnson',
        image_url: '/customers/lee-robinson.png',
        email: 'bob@example.com',
        amount: '$1,500.75',
      },
      {
        id: '4',
        name: 'Alice Wilson',
        image_url: '/customers/michael-novotny.png',
        email: 'alice@example.com',
        amount: '$600.25',
      },
      {
        id: '5',
        name: 'Charlie Brown',
        image_url: '/customers/amy-burns.png',
        email: 'charlie@example.com',
        amount: '$2,100.00',
      },
    ];
  }
}

export async function fetchCardData() {
  // Return placeholder data if database is not configured
  if (!isDbConfigured) {
    console.log('Database not configured, returning placeholder card data');
    return {
      numberOfCustomers: 12,
      numberOfInvoices: 25,
      totalPaidInvoices: '$15,750.00',
      totalPendingInvoices: '$3,245.00',
    };
  }

  try {
    // You can probably combine these into a single SQL query
    // However, we are intentionally splitting them to demonstrate
    // how to initialize multiple queries in parallel with JS.
    const invoiceCountPromise = sql!`SELECT COUNT(*) FROM invoices`;
    const customerCountPromise = sql!`SELECT COUNT(*) FROM customers`;
    const invoiceStatusPromise = sql!`SELECT
         SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS "paid",
         SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS "pending"
         FROM invoices`;

    const data = await Promise.all([
      invoiceCountPromise,
      customerCountPromise,
      invoiceStatusPromise,
    ]);

    const numberOfInvoices = Number(data[0][0].count ?? '0');
    const numberOfCustomers = Number(data[1][0].count ?? '0');
    const totalPaidInvoices = formatCurrency(data[2][0].paid ?? '0');
    const totalPendingInvoices = formatCurrency(data[2][0].pending ?? '0');

    return {
      numberOfCustomers,
      numberOfInvoices,
      totalPaidInvoices,
      totalPendingInvoices,
    };
  } catch (error) {
    console.error('Database Error:', error);
    console.log('Database tables not found, returning placeholder card data');
    
    // Return placeholder card data for development
    return {
      numberOfCustomers: 12,
      numberOfInvoices: 25,
      totalPaidInvoices: '$15,750.00',
      totalPendingInvoices: '$3,245.00',
    };
  }
}

const ITEMS_PER_PAGE = 6;
export async function fetchFilteredInvoices(
  query: string,
  currentPage: number,
) {
  if (!isDbConfigured) {
    return [];
  }

  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const invoices = await sql!<InvoicesTable[]>`
      SELECT
        invoices.id,
        invoices.amount,
        invoices.date,
        invoices.status,
        customers.name,
        customers.email,
        customers.image_url
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE
        customers.name ILIKE ${`%${query}%`} OR
        customers.email ILIKE ${`%${query}%`} OR
        invoices.amount::text ILIKE ${`%${query}%`} OR
        invoices.date::text ILIKE ${`%${query}%`} OR
        invoices.status ILIKE ${`%${query}%`}
      ORDER BY invoices.date DESC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;

    return invoices;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoices.');
  }
}

export async function fetchInvoicesPages(query: string) {
  if (!isDbConfigured) {
    return 1;
  }

  try {
    const data = await sql!`SELECT COUNT(*)
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE
      customers.name ILIKE ${`%${query}%`} OR
      customers.email ILIKE ${`%${query}%`} OR
      invoices.amount::text ILIKE ${`%${query}%`} OR
      invoices.date::text ILIKE ${`%${query}%`} OR
      invoices.status ILIKE ${`%${query}%`}
  `;

    const totalPages = Math.ceil(Number(data[0].count) / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error('Database Error:', error);
    console.log('Database tables not found, returning 1 page for invoice pagination');
    
    // Return 1 page for development when database is not available
    return 1;
  }
}

export async function fetchInvoiceById(id: string) {
  if (!isDbConfigured) {
    return null;
  }

  try {
    const data = await sql!<InvoiceForm[]>`
      SELECT
        invoices.id,
        invoices.customer_id,
        invoices.amount,
        invoices.status
      FROM invoices
      WHERE invoices.id = ${id};
    `;

    const invoice = data.map((invoice: InvoiceForm) => ({
      ...invoice,
      // Convert amount from cents to dollars
      amount: invoice.amount / 100,
    }));

    return invoice[0];
  } catch (error) {
    console.error('Database Error:', error);
    console.log('Database tables not found, returning null for invoice');
    return null;
  }
}

export async function fetchCustomers() {
  if (!isDbConfigured) {
    return [];
  }

  try {
    const customers = await sql!<CustomerField[]>`
      SELECT
        id,
        name
      FROM customers
      ORDER BY name ASC
    `;

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    console.log('Database tables not found, returning placeholder customer data');
    
    // Return placeholder customers for development
    return [
      { id: '3958dc9e-712f-4377-85e9-fec4b6a6442a', name: 'Delba de Oliveira' },
      { id: '3958dc9e-742f-4377-85e9-fec4b6a6442a', name: 'Lee Robinson' },
      { id: '3958dc9e-787f-4377-85e9-fec4b6a6442a', name: 'Hector Simpson' },
      { id: '50ca3e18-62cd-11ee-8c99-0242ac120002', name: 'Steven Tey' },
      { id: 'd6e15727-9fe1-4961-8c5b-ea44a9bd81aa', name: 'Steph Dietz' },
      { id: '126eed9c-c90c-4ef6-a4a8-fcf7408d3c66', name: 'Michael Novotny' },
      { id: 'CC27C14A-0ACF-4F4A-A6C9-D45682C144B9', name: 'Amy Burns' },
      { id: '13D07535-C59E-4157-A011-F8D2EF4E0CBB', name: 'Balazs Orban' },
    ];
  }
}

export async function fetchFilteredCustomers(query: string) {
  if (!isDbConfigured) {
    return [];
  }

  try {
    const data = await sql!<CustomersTableType[]>`
		SELECT
		  customers.id,
		  customers.name,
		  customers.email,
		  customers.image_url,
		  COUNT(invoices.id) AS total_invoices,
		  SUM(CASE WHEN invoices.status = 'pending' THEN invoices.amount ELSE 0 END) AS total_pending,
		  SUM(CASE WHEN invoices.status = 'paid' THEN invoices.amount ELSE 0 END) AS total_paid
		FROM customers
		LEFT JOIN invoices ON customers.id = invoices.customer_id
		WHERE
		  customers.name ILIKE ${`%${query}%`} OR
        customers.email ILIKE ${`%${query}%`}
		GROUP BY customers.id, customers.name, customers.email, customers.image_url
		ORDER BY customers.name ASC
	  `;

    const customers = data.map((customer: CustomersTableType) => ({
      ...customer,
      total_pending: formatCurrency(customer.total_pending),
      total_paid: formatCurrency(customer.total_paid),
    }));

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch customer table.');
  }
}
