<template>
  <div class="member-cards-wrapper">

    <!-- Filter Bar -->
    <div class="filter-bar">
      <div class="search-wrap">
        <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          class="search-input"
          type="text"
          placeholder="Search members"
          :value="searchText"
          @input="searchText = $event.target.value"
        />
        <button v-if="searchText" class="clear-btn" @click="searchText = ''" aria-label="Clear search">
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="dropdown-wrap">
        <select class="filter-select" :value="filterRole" @change="filterRole = $event.target.value">
          <option value="">All Roles</option>
          <option v-for="r in roleOptions" :key="r" :value="r">{{ capitalize(r) }}</option>
        </select>
        <button v-if="filterRole" class="clear-btn" @click="filterRole = ''" aria-label="Clear role">
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="dropdown-wrap">
        <select class="filter-select" :value="filterStatus" @change="filterStatus = $event.target.value">
          <option value="">All Statuses</option>
          <option v-for="s in statusOptions" :key="s" :value="s">{{ capitalize(s) }}</option>
        </select>
        <button v-if="filterStatus" class="clear-btn" @click="filterStatus = ''" aria-label="Clear status">
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <button class="reset-btn" @click="resetFilters">Reset</button>
    </div>

    <!-- Cards -->
    <div
      v-for="item in filteredItems"
      :key="item.id"
      class="member-card"
    >
      <!-- Card Header: Name + Manage button -->
      <div class="card-header">
        <button
          class="btn-name"
          :style="getNameButtonStyle(item.id)"
          @mouseenter="setHover('name', item.id, true)"
          @mouseleave="setHover('name', item.id, false)"
          @mousedown="setActive('name', item.id, true)"
          @mouseup="setActive('name', item.id, false)"
          @click="handleNameClick(item)"
        >
          {{ item.fullName }}
        </button>
        <button
          class="btn-manage"
          :style="getManageButtonStyle(item.id)"
          @mouseenter="setHover('manage', item.id, true)"
          @mouseleave="setHover('manage', item.id, false)"
          @mousedown="setActive('manage', item.id, true)"
          @mouseup="setActive('manage', item.id, false)"
          @click="handleManageClick(item)"
        >
          Manage
        </button>
      </div>

      <!-- Card Fields -->
      <div class="card-field">
        <span class="field-label">Email</span>
        <span
          class="field-value email-value"
          @click="handleEmailClick(item)"
        >{{ item.email }}</span>
      </div>

      <div class="card-field">
        <span class="field-label">Role</span>
        <span :class="'role-badge role-' + item.role">{{ capitalize(item.role) }}</span>
      </div>

      <div class="card-field">
        <span class="field-label">Joined</span>
        <span class="field-value">{{ formatDate(item.joined) }}</span>
      </div>

      <div class="card-field">
        <span class="field-label">Status</span>
        <span :class="'status-badge status-' + item.statusKey">{{ capitalize(item.status) }}</span>
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="filteredItems.length === 0" class="empty-state">
      No members match your filters.
    </div>

  </div>
</template>

<script>
import { ref, computed, watch } from 'vue';

export default {
  name: 'EntrustiaMemberCards',
  props: {
    uid: { type: String, required: true },
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
  },
  emits: ['trigger-event'],
  setup(props, { emit }) {

    /* wwEditor:start */
    const isEditing = computed(() => props.wwEditorState && props.wwEditorState.isEditing);
    /* wwEditor:end */

    // Filter state
    const searchText = ref('');
    const filterRole = ref('');
    const filterStatus = ref('');

    // Hover / active state maps: 'manage:{id}' or 'name:{id}'
    const hoverState = ref({});
    const activeState = ref({});

    function setHover(type, id, val) {
      hoverState.value = Object.assign({}, hoverState.value, { [type + ':' + id]: val });
    }
    function setActive(type, id, val) {
      activeState.value = Object.assign({}, activeState.value, { [type + ':' + id]: val });
    }

    function getManageButtonStyle(id) {
      var key = 'manage:' + id;
      var isActive = activeState.value[key];
      var isHover = hoverState.value[key];
      if (isActive) {
        return { backgroundColor: '#1e4d38', color: '#ffffff', borderColor: '#1e4d38' };
      }
      if (isHover) {
        return { backgroundColor: '#235c43', color: '#ffffff', borderColor: '#235c43' };
      }
      return { backgroundColor: '#2d6a4f', color: '#ffffff', borderColor: '#2d6a4f' };
    }

    function getNameButtonStyle(id) {
      var key = 'name:' + id;
      var isHover = hoverState.value[key];
      var isActive = activeState.value[key];
      if (isActive) {
        return { color: '#1e4d38', textDecoration: 'underline' };
      }
      if (isHover) {
        return { color: '#2d6a4f', textDecoration: 'underline' };
      }
      return { color: '#1a1a1a', textDecoration: 'none' };
    }

    // Internal variables
    const { value: selectedItem, setValue: setSelectedItem } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'selectedItem',
      type: 'object',
      defaultValue: {},
    });

    const { value: itemCount, setValue: setItemCount } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'itemCount',
      type: 'number',
      defaultValue: 0,
    });

    const { value: filteredCount, setValue: setFilteredCount } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'filteredCount',
      type: 'number',
      defaultValue: 0,
    });

    // Processed items from props
    const processedItems = computed(() => {
      var items = props.content && props.content.data ? props.content.data : [];
      if (!Array.isArray(items)) items = [];

      var formulaApi = wwLib.wwFormula.useFormula();
      var resolveMappingFormula = formulaApi.resolveMappingFormula;

      return items.map(function(item) {
        var id = resolveMappingFormula(props.content && props.content.dataIdFormula, item) || item.id || '';
        var firstName = resolveMappingFormula(props.content && props.content.dataNameFormula, item) || item.first_name || '';
        var lastName = resolveMappingFormula(props.content && props.content.dataLastNameFormula, item) || item.last_name || '';
        var email = resolveMappingFormula(props.content && props.content.dataEmailFormula, item) || item.email || '';
        var role = resolveMappingFormula(props.content && props.content.dataRoleFormula, item) || item.role || '';
        var status = resolveMappingFormula(props.content && props.content.dataStatusFormula, item) || item.status || '';
        var joined = resolveMappingFormula(props.content && props.content.dataJoinedFormula, item) || item.created_at || '';

        return {
          id: id,
          fullName: (firstName + ' ' + lastName).trim() || email || 'Unknown',
          firstName: firstName,
          lastName: lastName,
          email: email,
          role: role,
          status: status,
          statusKey: (status + '').toLowerCase().replace(/\s+/g, '-'),
          joined: joined,
          originalItem: item
        };
      });
    });

    // Unique role options derived from data
    const roleOptions = computed(() => {
      var seen = {};
      var opts = [];
      processedItems.value.forEach(function(item) {
        var r = item.role;
        if (r && !seen[r]) {
          seen[r] = true;
          opts.push(r);
        }
      });
      return opts;
    });

    // Unique status options derived from data
    const statusOptions = computed(() => {
      var seen = {};
      var opts = [];
      processedItems.value.forEach(function(item) {
        var s = item.status;
        if (s && !seen[s]) {
          seen[s] = true;
          opts.push(s);
        }
      });
      return opts;
    });

    // Filtered items
    const filteredItems = computed(() => {
      var items = processedItems.value;
      var search = searchText.value ? searchText.value.toLowerCase() : '';
      var role = filterRole.value ? filterRole.value.toLowerCase() : '';
      var status = filterStatus.value ? filterStatus.value.toLowerCase() : '';

      return items.filter(function(item) {
        var matchSearch = true;
        if (search) {
          var fullName = item.fullName ? item.fullName.toLowerCase() : '';
          var email = item.email ? item.email.toLowerCase() : '';
          matchSearch = fullName.indexOf(search) !== -1 || email.indexOf(search) !== -1;
        }

        var matchRole = true;
        if (role) {
          matchRole = (item.role + '').toLowerCase() === role;
        }

        var matchStatus = true;
        if (status) {
          matchStatus = (item.status + '').toLowerCase() === status;
        }

        return matchSearch && matchRole && matchStatus;
      });
    });

    // Sync internal variables when counts change
    watch(
      function() { return processedItems.value.length; },
      function(val) { setItemCount(val); },
      { immediate: true }
    );

    watch(
      function() { return filteredItems.value.length; },
      function(val) { setFilteredCount(val); },
      { immediate: true }
    );

    function resetFilters() {
      searchText.value = '';
      filterRole.value = '';
      filterStatus.value = '';
    }

    function capitalize(str) {
      if (!str) return '';
      var s = str + '';
      return s.charAt(0).toUpperCase() + s.slice(1);
    }

    function formatDate(raw) {
      if (!raw) return '';
      try {
        var d = new Date(raw);
        if (isNaN(d.getTime())) return raw;
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var day = d.getDate();
        var month = months[d.getMonth()];
        var year = d.getFullYear();
        var dd = day < 10 ? '0' + day : '' + day;
        return month + ' ' + dd + ', ' + year;
      } catch (e) {
        return raw;
      }
    }

    function handleManageClick(item) {
      setSelectedItem(item.originalItem);
      emit('trigger-event', {
        name: 'manage-click',
        event: { row: item.originalItem }
      });
    }

    function handleNameClick(item) {
      setSelectedItem(item.originalItem);
      emit('trigger-event', {
        name: 'name-click',
        event: { row: item.originalItem }
      });
    }

    function handleEmailClick(item) {
      setSelectedItem(item.originalItem);
      emit('trigger-event', {
        name: 'email-click',
        event: { row: item.originalItem }
      });
    }

    return {
      props,
      searchText,
      filterRole,
      filterStatus,
      filteredItems,
      roleOptions,
      statusOptions,
      resetFilters,
      capitalize,
      formatDate,
      handleManageClick,
      handleNameClick,
      handleEmailClick,
      setHover,
      setActive,
      getManageButtonStyle,
      getNameButtonStyle,
      selectedItem,
      itemCount,
      filteredCount,
      /* wwEditor:start */
      isEditing,
      /* wwEditor:end */
    };
  }
};
</script>

<style scoped>
.member-cards-wrapper {
  width: 100%;
  box-sizing: border-box;
}

/* ── Filter Bar ── */
.filter-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 0;
}

.search-wrap {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1 1 140px;
  min-width: 120px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 0 8px;
  height: 36px;
  box-sizing: border-box;
}

.search-icon {
  flex-shrink: 0;
  margin-right: 6px;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 13px;
  color: #1a1a1a;
  background: transparent;
  min-width: 0;
}

.search-input::placeholder {
  color: #9ca3af;
}

.clear-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  color: #888;
}

.dropdown-wrap {
  position: relative;
  display: flex;
  align-items: center;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 0 6px;
  height: 36px;
  box-sizing: border-box;
  flex: 0 1 120px;
  min-width: 100px;
}

.filter-select {
  border: none;
  outline: none;
  font-size: 13px;
  color: #1a1a1a;
  background: transparent;
  flex: 1;
  min-width: 0;
  cursor: pointer;
  appearance: auto;
}

.reset-btn {
  background: none;
  border: none;
  font-size: 13px;
  color: #2d6a4f;
  text-decoration: underline;
  cursor: pointer;
  padding: 0 4px;
  white-space: nowrap;
  flex-shrink: 0;
}

.reset-btn:hover {
  color: #1e4d38;
}

/* ── Member Card ── */
.member-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 14px 16px;
  box-sizing: border-box;
  width: 100%;
  margin-top: 16px;
}

.member-card:first-of-type {
  margin-top: 10px;
}

/* Card Header */
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.btn-name {
  background: none;
  border: none;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  text-align: left;
  transition: color 0.15s, text-decoration 0.15s;
}

.btn-manage {
  border: none;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  padding: 6px 14px;
  cursor: pointer;
  transition: background-color 0.15s;
  flex-shrink: 0;
}

/* Card Fields */
.card-field {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 6px 0;
  border-top: 1px solid #f3f4f6;
  gap: 8px;
}

.field-label {
  font-size: 12px;
  color: #6b7280;
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
}

.field-value {
  font-size: 13px;
  color: #1a1a1a;
  text-align: right;
  word-break: break-word;
}

.email-value {
  color: #2d6a4f;
  cursor: pointer;
  text-decoration: underline;
  font-size: 13px;
  text-align: right;
}

.email-value:hover {
  color: #1e4d38;
}

/* Role Badge */
.role-badge {
  font-size: 12px;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 4px;
  background: #f3f4f6;
  color: #374151;
}

.role-owner {
  background: #ecfdf5;
  color: #065f46;
}

.role-admin {
  background: #eff6ff;
  color: #1e40af;
}

.role-member {
  background: #f3f4f6;
  color: #374151;
}

/* Status Badge */
.status-badge {
  font-size: 12px;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 4px;
}

.status-active {
  background: #ecfdf5;
  color: #15803d;
}

.status-suspended {
  background: #fef2f2;
  color: #b91c1c;
}

.status-inactive {
  background: #f9fafb;
  color: #6b7280;
}

/* Empty State */
.empty-state {
  text-align: center;
  color: #9ca3af;
  font-size: 14px;
  padding: 32px 16px;
  margin-top: 10px;
}
</style>
