import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSubnet,
  chmodStateToOctal,
  chmodStateToSymbolic,
  decodeBase64Utf8,
  decimalToRepresentations,
  encodeBase64Utf8,
  evaluateLinuxCommand,
  parseOctalChmod,
  simulateSqlLogin,
} from './cyberTools';

test('calculateSubnet computes 10.10.20.0/25 accurately (PDF Module 4 exercise)', () => {
  const res = calculateSubnet('10.10.20.0/25');
  assert.equal(res.valid, true);
  assert.equal(res.subnetMask, '255.255.255.128');
  assert.equal(res.networkAddress, '10.10.20.0');
  assert.equal(res.firstUsable, '10.10.20.1');
  assert.equal(res.lastUsable, '10.10.20.126');
  assert.equal(res.broadcastAddress, '10.10.20.127');
  assert.equal(res.usableHosts, 126);
});

test('calculateSubnet rejects invalid CIDR inputs', () => {
  assert.equal(calculateSubnet('999.0.0.1/24').valid, false);
  assert.equal(calculateSubnet('192.168.1.1/35').valid, false);
  assert.equal(calculateSubnet('not-an-ip').valid, false);
});

test('chmod parser and builder handle 4750 SUID accurately (PDF Module 2 exercise)', () => {
  const parsed = parseOctalChmod('4750');
  assert.ok(parsed);
  assert.equal(chmodStateToOctal(parsed), '4750');
  assert.equal(chmodStateToSymbolic(parsed), 'rwsr-x---');

  const sshKey = parseOctalChmod('600');
  assert.ok(sshKey);
  assert.equal(chmodStateToSymbolic(sshKey), 'rw-------');
});

test('decimalToRepresentations converts 192 and 255 (PDF Module 3 exercise)', () => {
  const r192 = decimalToRepresentations(192);
  assert.equal(r192.valid, true);
  assert.equal(r192.binary8, '11000000');
  assert.equal(r192.hex, '0xC0');

  const r255 = decimalToRepresentations(255);
  assert.equal(r255.binary8, '11111111');
  assert.equal(r255.hex, '0xFF');
});

test('Base64 UTF-8 decodes curriculum puzzle correctly', () => {
  const decoded = decodeBase64Utf8('Q3liZXJTZWN1cml0eTIwMjc=');
  assert.equal(decoded.ok, true);
  assert.equal(decoded.value, 'CyberSecurity2027');
  assert.equal(encodeBase64Utf8('Admin:123456'), 'QWRtaW46MTIzNDU2');
});

test('SQL login simulator demonstrates injection vs prepared statement protection', () => {
  const vuln = simulateSqlLogin("' OR '1'='1", 'vulnerable');
  assert.equal(vuln.injected, true);
  assert.equal(vuln.severity, 'vulnerable');
  assert.ok(vuln.rows.length > 1);

  const safe = simulateSqlLogin("' OR '1'='1", 'parameterized');
  assert.equal(safe.injected, false);
  assert.equal(safe.severity, 'safe');
  assert.equal(safe.rows.length, 0);
});

test('Linux terminal evaluator recognizes lab tasks', () => {
  const r1 = evaluateLinuxCommand('find / -perm -4000 -type f 2>/dev/null');
  assert.equal(r1.taskCompleted, 'find-suid');
  const r2 = evaluateLinuxCommand('grep "Failed password" /var/log/auth.log');
  assert.equal(r2.taskCompleted, 'grep-log');
});
