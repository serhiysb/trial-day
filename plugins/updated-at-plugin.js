export default function updatedAtPlugin() {
    return {
      id: 'updated-at-plugin',
      decorators: {
        oas3: {
          'inject-updated-at': UpdatedAtDecorator,
        },
      },
    };
  }
  
  function UpdatedAtDecorator() {
    const currentDate = new Date().toISOString().split('T')[0];
  
    return {
      Operation: {
        leave(target) {
          target['x-updatedAt'] = currentDate;
        },
      },
    };
  }