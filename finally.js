async function processTask() {
  try {
    console.log('Processing...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Done');
  } catch (error) {
    console.log('Error:', error);
  } finally {
    console.log('Cleanup always runs');
  }
}

processTask();