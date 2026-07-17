import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const source = resolve(process.cwd(), '../cartfrican-api/openapi/openapi.json');
const target = resolve(process.cwd(), 'src/api/generated/contract.ts');
const document = JSON.parse(readFileSync(source, 'utf8'));
const referenceName = (reference) => reference.split('/').at(-1);

function toType(schema, depth = 0) {
  if (!schema || Object.keys(schema).length === 0) return 'unknown';
  if (schema.$ref) return `Schemas[${JSON.stringify(referenceName(schema.$ref))}]`;
  if (schema.oneOf) return schema.oneOf.map((entry) => toType(entry, depth)).join(' | ');
  if (schema.anyOf) return schema.anyOf.map((entry) => toType(entry, depth)).join(' | ');
  if (schema.allOf) return schema.allOf.map((entry) => toType(entry, depth)).join(' & ');
  if (schema.enum) return schema.enum.map((value) => JSON.stringify(value)).join(' | ');
  if (Array.isArray(schema.type)) return schema.type.map((type) => toType({ ...schema, type }, depth)).join(' | ');
  if (schema.type === 'array') return `Array<${toType(schema.items, depth)}>`;
  if (schema.type === 'object' || schema.properties) {
    if (!schema.properties && schema.additionalProperties) return `Record<string, ${toType(schema.additionalProperties, depth)}>`;
    const required = new Set(schema.required ?? []);
    const indentation = '  '.repeat(depth + 1);
    const closing = '  '.repeat(depth);
    const properties = Object.entries(schema.properties ?? {}).map(([name, value]) => `${indentation}${JSON.stringify(name)}${required.has(name) ? '' : '?'}: ${toType(value, depth + 1)};`);
    if (schema.additionalProperties) properties.push(`${indentation}[key: string]: ${toType(schema.additionalProperties, depth + 1)};`);
    return `{\n${properties.join('\n')}\n${closing}}`;
  }
  if (schema.type === 'integer' || schema.type === 'number') return 'number';
  if (schema.type === 'boolean') return 'boolean';
  if (schema.type === 'null') return 'null';
  if (schema.type === 'string') return 'string';
  return 'unknown';
}

const schemas = Object.entries(document.components?.schemas ?? {}).map(([name, schema]) => `  ${JSON.stringify(name)}: ${toType(schema, 1)};`).join('\n');
const operations = [];
for (const [path, pathItem] of Object.entries(document.paths ?? {})) {
  for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
    const operation = pathItem[method];
    if (!operation) continue;
    const requestSchema = operation.requestBody?.content?.['application/json']?.schema;
    const success = Object.entries(operation.responses ?? {}).find(([status]) => /^2\d\d$/.test(status));
    const responseSchema = success?.[1]?.content?.['application/json']?.schema;
    operations.push(`  ${JSON.stringify(`${method.toUpperCase()} ${path}`)}: { request: ${requestSchema ? toType(requestSchema, 1) : 'never'}; response: ${responseSchema ? toType(responseSchema, 1) : 'void'} };`);
  }
}
const output = `// Generated from ../cartfrican-api/openapi/openapi.json. Do not edit by hand.\n\nexport interface Schemas {\n${schemas}\n}\n\nexport interface Operations {\n${operations.join('\n')}\n}\n\nexport type OperationKey = keyof Operations;\nexport type OperationRequest<K extends OperationKey> = Operations[K]["request"];\nexport type OperationResponse<K extends OperationKey> = Operations[K]["response"];\n`;
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, output, 'utf8');
console.log(`Generated ${target} from ${source}`);
